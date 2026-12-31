import {
  MAX_REQUEST, MAX_QUESTIONS, CATEGORIES, STATUS_LABELS, editItem,
  buildQuestions, buildChecklist, buildBrief, formatQuestions, openPoints,
} from './shared/core.js';
import * as store from './history.js';
import { createDeck } from './deck.js';
import { EXAMPLES } from './examples.js';
import { $, el, highlight } from './dom.js';
import { sharePayload, newCode } from './shared/share.js';
import { makeLink, route } from './share-ui.js';

const deck = createDeck(document.querySelector('main'));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const CLIENT_TIMEOUT_MS = 52_000;

let report = null;
let running = null;

/* ---------- Motion ---------- */

// Fades a row out before it is re-rendered away. State is changed by the
// caller first, so nothing is lost if the page closes mid-animation.
async function leave(node) {
  if (reducedMotion.matches || !node?.animate) return;
  await node.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(24px)' }],
    { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
}
const arrive = (node) => node?.classList.add('arrive');

let enterTimer;
function playEntrance() {
  const root = $('report');
  root.classList.remove('entering');
  void root.offsetWidth; // restart the animations
  root.querySelectorAll('.item, #checklist li, #questions li').forEach((node, i) => {
    node.style.setProperty('--i', Math.min(i, 8));
  });
  root.classList.add('entering');
  clearTimeout(enterTimer);
  enterTimer = setTimeout(() => root.classList.remove('entering'), 600);
}

/* ---------- Progress ---------- */

// Percent reached when each real server step starts and finishes.
const PROGRESS = { reading: [3, 10], extracting: [14, 70], checking: [74, 80], gaps: [84, 90], building: [94, 100] };
let clockTimer;
let startedAt = 0;

function setPercent(value) {
  $('bar').setAttribute('aria-valuenow', value);
  $('bar').style.setProperty('--p', `${value}%`);
  $('percent').textContent = `${value}%`;
}
const seconds = () => `${((performance.now() - startedAt) / 1000).toFixed(1)} s`;
// On wide screens the panel stays on the right, so it needs a resting state.
function resetProgress() {
  clearInterval(clockTimer);
  document.querySelectorAll('[data-step]').forEach((li) => {
    li.className = '';
    li.querySelector('span').textContent = '';
  });
  $('progress').className = 'progress';
  $('phase').textContent = 'Ready';
  $('elapsed').textContent = '0.0 s';
  $('skeleton').hidden = true;
  setPercent(0);
}
function startProgress() {
  startedAt = performance.now();
  resetProgress();
  $('progress').className = 'progress running';
  $('phase').textContent = 'Sending your request';
  $('elapsed').textContent = '0.0 s';
  setPercent(0);
  clearInterval(clockTimer);
  clockTimer = setInterval(() => { $('elapsed').textContent = seconds(); }, 100);
}
function endProgress(state, label) {
  clearInterval(clockTimer);
  $('elapsed').textContent = seconds();
  $('progress').className = `progress ${state}`;
  $('phase').textContent = label;
  $('skeleton').hidden = true;
}

function notice(message) {
  $('notice').textContent = message;
  $('notice').hidden = !message;
}
const scrollTo = (node, block = 'start') => deck.reveal(node, block);

/* ---------- Saving ---------- */

let saveTimer;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (!report) return;
  report.updatedAt = Date.now();
  if (!store.save(report)) notice('This browser would not save the report. Copy the brief before you leave the page.');
  renderRecent();
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(persist, 300);
}
addEventListener('pagehide', () => { if (saveTimer) persist(); });

/* ---------- Input ---------- */

const input = $('request');
function updateCounter() {
  $('counter').textContent = `${input.value.length} / ${MAX_REQUEST}`;
}
input.value = store.loadDraft();
updateCounter();
input.addEventListener('input', () => {
  updateCounter();
  store.saveDraft(input.value);
});

document.querySelectorAll('[data-example]').forEach((button) => button.addEventListener('click', () => {
  const current = input.value.trim();
  if (current && !EXAMPLES.includes(current) && !confirm('Replace the text in the box with this example?')) return;
  input.value = EXAMPLES[Number(button.dataset.example)];
  input.dispatchEvent(new Event('input'));
  input.focus();
}));

/* ---------- Running ---------- */

const stepNode = (step) => document.querySelector(`[data-step="${step}"]`);

function setStage({ step, state, note }) {
  const node = stepNode(step);
  if (!node) return;
  node.className = state;
  node.querySelector('span').textContent = note;
  if (state === 'active') {
    $('phase').textContent = node.querySelector('b').textContent;
  }
  setPercent(PROGRESS[step][state === 'done' ? 1 : 0]);
  if (step === 'extracting') $('skeleton').hidden = state === 'done';
  $('live').textContent = `${node.querySelector('b').textContent}: ${state === 'done' ? 'done. ' : ''}${note}`;
}

async function readEvents(response, onEvent) {
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += value;
    let cut;
    while ((cut = buffer.indexOf('\n\n')) !== -1) {
      const block = buffer.slice(0, cut);
      buffer = buffer.slice(cut + 2);
      const event = block.match(/^event: (.*)$/m)?.[1];
      const data = block.match(/^data: (.*)$/m)?.[1];
      if (event && data) onEvent(event, JSON.parse(data));
    }
  }
}

class Failure extends Error {
  constructor(message, retryable = true) {
    super(message);
    this.retryable = retryable;
  }
}

async function analyze() {
  if (running) return;
  const text = input.value;
  $('error').hidden = true;
  notice('');
  if (!text.trim()) return fail(new Failure('Paste a client request first.', false));

  if (saveTimer) persist();
  report = null;
  $('report').hidden = true;
  leaveReview();
  $('progress').hidden = false;
  $('recent').hidden = true;
  startProgress();
  if (matchMedia('(max-width: 1099px)').matches) scrollTo($('progress'), 'nearest');
  $('submit').disabled = true;
  $('submit').classList.add('busy');
  $('submit').textContent = 'Building';
  $('cancel').hidden = false;

  const controller = new AbortController();
  running = controller;
  const timer = setTimeout(() => controller.abort('timeout'), CLIENT_TIMEOUT_MS);
  let result = null;
  let serverError = null;
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Failure(body.message || 'The server could not handle the request.');
    }
    await readEvents(response, (event, data) => {
      if (event === 'stage') setStage(data);
      else if (event === 'result') result = data;
      else if (event === 'error') serverError = data;
    });
    if (serverError) throw new Failure(serverError.message, serverError.retryable);
    if (!result) throw new Failure('The connection closed before the brief was ready.');

    report = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(), request: text, items: result.items,
      checks: {}, extraChecks: [], briefOverride: null, questionsOverride: null,
    };
    persist();
    endProgress('complete', 'Brief ready');
    showReport();
  } catch (error) {
    if (controller.signal.reason === 'cancel') {
      endProgress('', 'Cancelled');
      resetProgress();
      $('progress').hidden = true;
    } else if (controller.signal.reason === 'timeout') {
      fail(new Failure('This took too long and was stopped.'));
    } else {
      fail(error instanceof Failure ? error : new Failure('Could not reach the server. Check your connection.'));
    }
  } finally {
    clearTimeout(timer);
    running = null;
    $('submit').disabled = false;
    $('submit').classList.remove('busy');
    $('submit').textContent = 'Build brief';
    $('cancel').hidden = true;
    clearInterval(clockTimer);
    renderRecent();
  }
}

function fail(error) {
  document.querySelectorAll('[data-step].active').forEach((li) => {
    li.className = 'failed';
    li.querySelector('span').textContent = 'Stopped';
  });
  if (!$('progress').hidden) endProgress('stopped', 'Stopped before finishing');
  $('error-text').textContent = `${error.message} Your text is still in the box.`;
  $('retry').hidden = !error.retryable;
  $('error').hidden = false;
}

$('intake').addEventListener('submit', (event) => { event.preventDefault(); analyze(); });
$('retry').addEventListener('click', analyze);
$('cancel').addEventListener('click', () => running?.abort('cancel'));

/* ---------- Report ---------- */

function showReport({ focus = true } = {}) {
  $('share-code-row').hidden = true;
  $('share-link').hidden = true;
  $('share-status').textContent = '';
  $('report').hidden = false;
  $('share-status').textContent = '';
  renderOriginal();
  renderItems();
  renderDerived();
  playEntrance();
  if (focus) {
    scrollTo($('review-card'));
    $('report-title').focus({ preventScroll: true });
  }
}

function renderOriginal() {
  highlight($('original'), report.request, report.items, showItem);
}

function flash(nodes) {
  nodes.forEach((n) => n.classList.add('flash'));
  setTimeout(() => nodes.forEach((n) => n.classList.remove('flash')), 1600);
}
function showQuote(id) {
  const marks = [...$('original').querySelectorAll(`mark[data-items~="${CSS.escape(id)}"]`)];
  if (!marks.length) return;
  scrollTo(marks[0], 'center');
  flash(marks);
}
function showItem(id) {
  const card = $('items').querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (!card) return;
  scrollTo(card, 'center');
  card.querySelector('.detail').focus({ preventScroll: true });
}

function itemCard(initial) {
  const current = () => report.items.find((i) => i.id === initial.id);
  const badge = el('span');
  const origin = el('span', { className: 'muted small' });
  const select = el('select', { 'aria-label': 'Status' },
    ...Object.entries(STATUS_LABELS).map(([value, label]) => el('option', { value, textContent: label })));
  const hint = el('p', { className: 'small muted' });
  const card = el('article', { 'data-id': initial.id });

  const paint = () => {
    const item = current();
    if (!item) return;
    if (badge.textContent && badge.textContent !== STATUS_LABELS[item.status]) {
      badge.animate?.([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], reducedMotion.matches ? 0 : 280);
    }
    card.classList.remove('confirmed', 'unclear', 'missing');
    card.classList.add('item', item.status);
    badge.className = `badge ${item.status}`;
    badge.textContent = STATUS_LABELS[item.status];
    select.value = item.status;
    origin.className = item.byClient ? 'badge client' : 'muted small';
    origin.textContent = item.byClient ? 'Changed by client' : !item.edited ? '' : item.quote ? 'edited by you' : 'added by you, not quoted from the request';
    hint.textContent = item.status === 'missing' && item.detail.trim()
      ? 'Choose Confirmed or Unclear to use this answer in the brief.'
      : item.status === 'missing' ? 'Type an answer, then set the status.' : '';
    hint.hidden = !hint.textContent;
  };
  const change = (changes) => {
    report.items = report.items.map((i) => (i.id === initial.id ? editItem(i, { ...changes, byClient: false }) : i));
    paint();
    renderDerived();
    scheduleSave();
  };
  select.addEventListener('change', () => change({ status: select.value }));

  // Native append() prints "null" for absent parts, so drop them first.
  card.append(...[
    el('div', { className: 'row between' },
      el('div', { className: 'row' }, badge, origin),
      el('div', { className: 'row' }, select,
        el('button', {
          type: 'button', className: 'x', textContent: '✕', 'aria-label': `Delete item: ${initial.topic}`,
          onclick: async () => {
            if (!confirm(`Delete “${current().topic}”?`)) return;
            const owner = report;
            owner.items = owner.items.filter((i) => i.id !== initial.id);
            scheduleSave();
            await leave(card);
            if (report !== owner) return;
            renderOriginal();
            renderItems();
            renderDerived();
          },
        }))),
    el('input', { type: 'text', className: 'topic', value: initial.topic, maxLength: 80, 'aria-label': 'Topic',
      oninput: (e) => change({ topic: e.target.value }) }),
    el('textarea', { className: 'detail', value: initial.detail, rows: 2, maxLength: 500, 'aria-label': 'Detail',
      placeholder: 'To be confirmed', oninput: (e) => change({ detail: e.target.value }) }),
    initial.quote && el('button', { type: 'button', className: 'quote', title: 'Show in the original request',
      onclick: () => showQuote(initial.id) }, el('mark', { textContent: `“${initial.quote}”` })),
    initial.vague?.length ? el('p', { className: 'small' }, 'Vague wording: ',
      el('span', { className: 'vague', textContent: initial.vague.join(', ') })) : null,
    initial.note ? el('p', { className: 'small muted', textContent: initial.note }) : null,
    hint,
  ].filter(Boolean));
  paint();
  return card;
}

function renderItems() {
  $('items').replaceChildren(...CATEGORIES.map((category) => {
    const own = report.items.filter((i) => i.category === category.key);
    return el('section', { className: 'category' },
      el('h3', { textContent: category.label }),
      ...own.map(itemCard),
      !own.length && el('p', { className: 'muted', textContent: 'Nothing here yet. To be confirmed.' }),
      el('button', {
        type: 'button', className: 'link', textContent: `Add to ${category.label.toLowerCase()}`,
        onclick: () => {
          const id = `u${Date.now().toString(36)}`;
          report.items.push({ id, category: category.key, topic: 'New item', detail: '', quote: '',
            status: 'missing', question: '', note: '', edited: true });
          renderItems();
          renderDerived();
          scheduleSave();
          const added = $('items').querySelector(`[data-id="${id}"]`);
          arrive(added);
          added.querySelector('.topic').select();
        },
      }));
  }));
}

/* ---------- Checklist, questions, brief ---------- */

const currentQuestions = () => report.questionsOverride
  ?? buildQuestions(report.items, report.request, (report.answers || []).map((a) => a.question));

function renderDerived() {
  const counts = { confirmed: 0, unclear: 0, missing: 0 };
  report.items.forEach((i) => { counts[i.status] += 1; });
  for (const [status, n] of Object.entries(counts)) {
    let badge = $('counts').querySelector(`.${status}`);
    if (!badge) $('counts').append(badge = el('span', { className: `badge ${status}` }));
    const text = `${n} ${STATUS_LABELS[status]}`;
    if (badge.textContent === text) continue;
    badge.textContent = text;
    if (!reducedMotion.matches) badge.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 280);
  }
  renderChecklist();
  renderOpenPoints();
  renderQuestions();
  renderBrief();
}

function renderOpenPoints() {
  const open = openPoints(report.items);
  $('open-points').replaceChildren(...(open.length ? open : ['None']).map((textContent) => el('li', { textContent })));
}

function renderChecklist() {
  const entries = buildChecklist(report.items, report.checks, report.extraChecks);
  $('checklist').replaceChildren(...entries.map((entry) => {
    const update = (changes) => {
      if (entry.custom) Object.assign(report.extraChecks.find((c) => c.id === entry.id), changes);
      else report.checks[entry.id] = { ...report.checks[entry.id], ...changes };
      scheduleSave();
    };
    const row = el('li', { className: entry.done ? 'done' : '' });
    row.append(
      el('input', { type: 'checkbox', checked: entry.done, 'aria-label': `Done: ${entry.text}`,
        onchange: (e) => { row.classList.toggle('done', e.target.checked); update({ done: e.target.checked }); } }),
      el('textarea', { value: entry.text, rows: 1, 'aria-label': 'Checklist item',
        oninput: (e) => update({ text: e.target.value }) }),
      el('button', { type: 'button', className: 'x', textContent: '✕', 'aria-label': `Remove: ${entry.text}`,
        onclick: async () => {
          const owner = report;
          if (entry.custom) owner.extraChecks = owner.extraChecks.filter((c) => c.id !== entry.id);
          else owner.checks[entry.id] = { ...owner.checks[entry.id], removed: true };
          scheduleSave();
          await leave(row);
          if (report === owner) renderChecklist();
        } }),
    );
    return row;
  }));
}

$('add-check').addEventListener('click', () => {
  report.extraChecks.push({ id: `c${Date.now().toString(36)}`, text: '', done: false });
  renderChecklist();
  scheduleSave();
  arrive($('checklist').lastElementChild);
  $('checklist').lastElementChild.querySelector('textarea').focus();
});

function renderQuestions() {
  const questions = currentQuestions();
  const edit = (mutate) => {
    const next = [...currentQuestions()];
    mutate(next);
    report.questionsOverride = next;
    $('questions-edited').hidden = false;
    scheduleSave();
  };
  $('questions').replaceChildren(...questions.map((question, index) => el('li', {}, el('div', {},
    el('textarea', { value: question, rows: 2, 'aria-label': `Question ${index + 1}`,
      oninput: (e) => edit((q) => { q[index] = e.target.value; }) }),
    el('button', { type: 'button', className: 'x', textContent: '✕', 'aria-label': `Remove question ${index + 1}`,
      onclick: async (e) => {
        const owner = report;
        edit((q) => q.splice(index, 1));
        $('questions').inert = true; // row numbers are stale until redrawn
        await leave(e.target.closest('li'));
        $('questions').inert = false;
        if (report === owner) renderQuestions();
      } })))));
  $('questions-edited').hidden = report.questionsOverride === null;
  $('add-question').hidden = questions.length >= MAX_QUESTIONS;
}

$('add-question').addEventListener('click', () => {
  report.questionsOverride = [...currentQuestions(), ''];
  renderQuestions();
  scheduleSave();
  arrive($('questions').lastElementChild);
  $('questions').lastElementChild.querySelector('textarea').focus();
});
$('reset-questions').addEventListener('click', () => {
  report.questionsOverride = null;
  renderQuestions();
  scheduleSave();
});

function renderBrief() {
  $('brief').value = report.briefOverride ?? buildBrief(report.items, report.answers);
  $('brief-edited').hidden = report.briefOverride === null;
}
$('brief').addEventListener('input', () => {
  report.briefOverride = $('brief').value;
  $('brief-edited').hidden = false;
  scheduleSave();
});
$('reset-brief').addEventListener('click', () => {
  if (!confirm('Replace your edited brief with one built from the items?')) return;
  report.briefOverride = null;
  renderBrief();
  scheduleSave();
});

async function copy(button, text) {
  if (button.classList.contains('copied')) return;
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard API needs HTTPS or localhost; fall back for other setups.
    const area = el('textarea', { value: text });
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) return notice('Copy failed. Select the text and copy it by hand.');
  }
  button.textContent = '✓ Copied';
  button.classList.add('copied');
  setTimeout(() => { button.textContent = label; button.classList.remove('copied'); }, 1500);
}
$('copy-brief').addEventListener('click', (e) => copy(e.target, $('brief').value));
$('copy-questions').addEventListener('click', (e) => copy(e.target, formatQuestions(currentQuestions())));

/* ---------- History ---------- */

const dialog = $('history');

const titleOf = (saved) => saved.request.replace(/\s+/g, ' ').trim().slice(0, 70);
const dateOf = (saved) => new Date(saved.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const statusCounts = (saved) => Object.entries(STATUS_LABELS).map(([status, label]) =>
  el('span', { className: `badge ${status}`, textContent: `${saved.items.filter((i) => i.status === status).length} ${label}` }));

function openReport(saved) {
  running?.abort('cancel');
  if (saveTimer) persist();
  leaveReview();
  // Read again: the card may be older than the last saved edit.
  const fresh = store.list().find((r) => r.id === saved.id) || saved;
  report = { checks: {}, extraChecks: [], briefOverride: null, questionsOverride: null, ...fresh };
  if (dialog.open) dialog.close();
  resetProgress();
  $('progress').hidden = true;
  $('error').hidden = true;
  showReport();
}

function renderRecent() {
  const reports = store.list().slice(0, 3);
  $('recent').hidden = !reports.length || !!running;
  $('recent-list').replaceChildren(...reports.map((saved, i) => {
    const button = el('button', { type: 'button', className: 'recent-card', onclick: () => openReport(saved) },
      el('span', { className: 'recent-title', textContent: titleOf(saved) }),
      el('span', { className: 'muted small', textContent: dateOf(saved) }),
      el('span', { className: 'row' }, ...statusCounts(saved)));
    button.style.setProperty('--i', i);
    return el('li', {}, button);
  }));
}

function renderHistory() {
  const reports = store.list();
  $('history-list').replaceChildren(...reports.map((saved, i) => {
    const title = titleOf(saved);
    const row = el('li', {},
      el('p', { textContent: title }),
      el('p', { className: 'muted small', textContent: dateOf(saved) }),
      el('div', { className: 'row' },
        el('button', { type: 'button', className: 'btn', textContent: 'Open', 'aria-label': `Open: ${title}`,
          onclick: () => openReport(saved) }),
        el('button', { type: 'button', className: 'btn danger', textContent: 'Delete', 'aria-label': `Delete: ${title}`,
          onclick: async () => {
            if (!confirm('Delete this report?')) return;
            if (report?.id === saved.id) closeReport();
            store.remove(saved.id);
            await leave(row);
            renderHistory();
            renderRecent();
          } })));
    row.style.setProperty('--i', Math.min(i, 10));
    return row;
  }));
  if (!reports.length) $('history-list').append(el('li', { textContent: 'No saved reports yet. Build a brief and it appears here.' }));
  $('clear-history').hidden = !reports.length;
}

function closeReport() {
  leaveReview();
  clearTimeout(saveTimer);
  saveTimer = null;
  report = null;
  $('report').hidden = true;
  resetProgress();
  $('progress').hidden = true;
}

function openHistory() {
  if (saveTimer) persist();
  renderHistory();
  dialog.classList.remove('closing');
  dialog.showModal();
}
async function closeHistory() {
  if (!reducedMotion.matches) {
    dialog.classList.add('closing');
    await Promise.all(dialog.getAnimations().map((a) => a.finished.catch(() => {})));
  }
  dialog.close();
  dialog.classList.remove('closing');
}
$('open-history').addEventListener('click', openHistory);
$('see-all').addEventListener('click', openHistory);
$('close-history').addEventListener('click', closeHistory);
$('clear-history').addEventListener('click', () => {
  if (!confirm('Delete every saved report? This cannot be undone.')) return;
  store.clear();
  closeReport();
  renderHistory();
  renderRecent();
});

renderRecent();

/* ---------- Section bar ---------- */

// The bar follows the report: shown when there is one, hidden otherwise.
new MutationObserver(() => { $('sectionbar').hidden = $('report').hidden; })
  .observe($('report'), { attributes: true, attributeFilter: ['hidden'] });
document.querySelectorAll('[data-goto]').forEach((button) => button.addEventListener('click', () => {
  scrollTo($(button.dataset.goto));
}));

/* ---------- Sharing ---------- */

// Drops a returned link from the address bar once the user moves on.
function leaveReview() {
  $('changes').hidden = true;
  if (location.hash.startsWith('#back=')) history.replaceState(null, '', location.pathname);
}

$('copy-code').addEventListener('click', () => copy($('copy-code'), $('share-code').value));
$('share').addEventListener('click', () => {
  if (saveTimer) persist();
  // One code per report, so the client keeps using the same one.
  if (!report.shareCode) {
    report.shareCode = newCode();
    persist();
  }
  $('share-code').value = report.shareCode;
  $('share-code-row').hidden = false;
  makeLink('share', sharePayload(report, currentQuestions()), report.shareCode,
    { field: $('share-link'), status: $('share-status'), copy, button: $('share') });
});

route({
  copy,
  findReport: (id) => store.list().find((r) => r.id === id),
  codes: () => store.list().map((r) => r.shareCode),
  report: () => report,
  open: (next) => {
    report = { checks: {}, extraChecks: [], briefOverride: null, questionsOverride: null, ...next };
    showReport({ focus: false });
  },
  update: (next, keep) => {
    report = next;
    showReport({ focus: false });
    if (keep) persist();
  },
  reveal: (node) => scrollTo(node),
});

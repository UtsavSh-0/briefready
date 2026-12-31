// The client view (#share=) and the freelancer's review of returned links (#back=).
import { CATEGORIES, STATUS_LABELS, buildBrief } from './shared/core.js';
import {
  LONG_LINK, LinkError, decode, encode, readLink, cleanCode, cleanClient, clientEdit, diff, applyChange, fingerprint,
} from './shared/share.js';
import { $, el, highlight } from './dom.js';

const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

/** Builds a link, shows it in `field`, copies it, and says what happened. */
export async function makeLink(kind, payload, code, { field, status, copy, button }) {
  status.textContent = '';
  field.hidden = true;
  try {
    const link = `${location.origin}${location.pathname}#${kind}=${await encode(payload, code)}`;
    field.value = link;
    field.hidden = false;
    status.textContent = [
      `Encrypted link ready (${link.length.toLocaleString()} characters). It opens only with the code.`,
      link.length > LONG_LINK ? 'It is long: check that your chat or email app does not cut it off.' : '',
      local ? 'It points at this computer, so other people can only open it once the site is deployed.' : '',
    ].filter(Boolean).join(' ');
    copy(button, link);
  } catch (error) {
    status.textContent = error instanceof LinkError ? error.message : 'This browser could not create the link.';
  }
}

/* ---------- Client view ---------- */

function clientView(payload, code, { copy }) {
  const key = `briefready.client.${fingerprint(JSON.stringify(payload))}`;
  let state = { items: structuredClone(payload.items), answers: payload.questions.map(() => '') };
  try {
    const saved = localStorage.getItem(key);
    if (saved) state = cleanClient(JSON.parse(saved), payload.request);
  } catch { /* start from the link */ }
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* the link can still be sent */ }
  };

  const base = new Map(payload.items.map((i) => [i.id, i]));
  const changed = (item) => {
    const before = base.get(item.id);
    return !before || before.topic.trim() !== item.topic.trim() || before.detail.trim() !== item.detail.trim();
  };
  // What each item will look like if the freelancer accepts it.
  const preview = (item) => {
    if (!changed(item)) return item;
    const before = base.get(item.id) || { ...item, topic: '', detail: '', status: 'missing' };
    return clientEdit(before, item);
  };

  function renderBrief() {
    const items = state.items.map(preview).map((item, i) => (changed(state.items[i])
      ? { ...item, topic: `${item.topic} [Changed by client]`, detail: item.detail && `${item.detail} [Changed by client]` }
      : item));
    const answers = state.answers.map((answer, i) => ({ question: payload.questions[i].text, answer: answer.trim() }))
      .filter((a) => a.answer);
    $('client-brief').value = buildBrief(items, answers);
    // An older link no longer matches what is on screen.
    $('client-link').hidden = true;
    $('client-status').textContent = '';
  }

  function card(item) {
    const badge = el('span');
    const mine = el('span', { className: 'badge client', textContent: 'Changed by client' });
    const node = el('article', {});
    const paint = () => {
      const shown = preview(item);
      node.className = `item ${shown.status}`;
      badge.className = `badge ${shown.status}`;
      badge.textContent = STATUS_LABELS[shown.status];
      mine.hidden = !changed(item);
    };
    const change = (field, value) => { item[field] = value; paint(); save(); renderBrief(); };
    node.append(...[
      el('div', { className: 'row between' }, el('div', { className: 'row' }, badge, mine),
        !base.has(item.id) && el('button', { type: 'button', className: 'x', textContent: '✕', 'aria-label': 'Remove your item',
          onclick: () => { state.items = state.items.filter((i) => i !== item); save(); renderItems(); renderBrief(); } })),
      el('input', { type: 'text', className: 'topic', value: item.topic, maxLength: 80, 'aria-label': 'Topic',
        oninput: (e) => change('topic', e.target.value) }),
      el('textarea', { className: 'detail', value: item.detail, rows: 2, maxLength: 500, 'aria-label': 'Detail',
        placeholder: 'To be confirmed', oninput: (e) => change('detail', e.target.value) }),
      item.quote && el('p', { className: 'small' }, 'You wrote: ', el('mark', { textContent: `“${item.quote}”` })),
    ].filter(Boolean));
    paint();
    return node;
  }

  function renderItems() {
    $('client-items').replaceChildren(...CATEGORIES.map((category) => el('section', { className: 'category' },
      el('h3', { textContent: category.label }),
      ...state.items.filter((i) => i.category === category.key).map(card),
      el('button', { type: 'button', className: 'link', textContent: `Add to ${category.label.toLowerCase()}`,
        onclick: () => {
          const item = { id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, category: category.key,
            topic: '', detail: '', status: 'missing', quote: '', question: '', note: '', edited: true };
          state.items.push(item);
          save();
          renderItems();
          renderBrief();
          const added = [...$('client-items').querySelectorAll('.category')][CATEGORIES.indexOf(category)];
          [...added.querySelectorAll('.topic')].at(-1).focus();
        } }))));
  }

  highlight($('client-original'), payload.request, payload.items);
  $('client-questions').replaceChildren(...payload.questions.map((q, i) => el('li', {},
    el('label', {}, q.text, el('textarea', { rows: 2, maxLength: 1000, value: state.answers[i] || '', placeholder: 'Your answer',
      oninput: (e) => { state.answers[i] = e.target.value; save(); renderBrief(); } })))));
  if (!payload.questions.length) $('client-questions').append(el('li', { textContent: 'No open questions.' }));
  renderItems();
  renderBrief();
  $('send-back').addEventListener('click', () => makeLink('back', {
    ...payload, kind: 'back',
    client: { items: state.items, answers: payload.questions.map((_, i) => state.answers[i] || '') },
  }, code, { field: $('client-link'), status: $('client-status'), copy, button: $('send-back') }));
  $('client').hidden = false;
}

/* ---------- Freelancer's review ---------- */

function reviewView(payload, code, host) {
  const changes = diff(payload);
  // Uses the saved report only if it is for the same request; nothing is
  // written to history until a change is accepted.
  const saved = host.findReport(payload.rid);
  // The code must be the one issued for that report, not just any valid code.
  const own = saved && saved.request === payload.request && saved.shareCode === code ? saved : null;
  host.open(own || {
    id: own || !saved ? payload.rid || `r${Date.now().toString(36)}` : `r${Date.now().toString(36)}`,
    createdAt: Date.now(), request: payload.request, items: structuredClone(payload.items),
    questionsOverride: payload.questions.map((q) => q.text),
    shareCode: code,
  });

  const name = (category) => CATEGORIES.find((c) => c.key === category)?.label || '';
  const line = (label, text) => el('p', { className: 'change-line' }, el('b', { textContent: `${label}: ` }), text || '(empty)');
  const words = (item) => (item ? `${item.topic}: ${item.detail || '(empty)'}` : '');

  function render() {
    const report = host.report();
    $('change-list').replaceChildren(...changes.map((change) => {
      const decided = report.reviewed?.[change.key];
      const title = change.type === 'answer' ? `Answer: ${change.question}`
        : `${change.type === 'add' ? 'New item in' : 'Edited in'} ${name(change.category)}`;
      const current = report.items.find((i) => i.id === (change.id || change.itemId));
      const moved = current && change.before && words(current) !== words(change.before);
      const decide = (accept) => {
        let next = host.report();
        if (accept) next = applyChange(next, change);
        next.reviewed = { ...next.reviewed, [change.key]: accept ? 'accepted' : 'rejected' };
        // A rejection alone never creates a history entry.
        host.update(next, accept || !!host.findReport(next.id));
        render();
      };
      return el('li', {},
        el('p', {}, el('span', { className: 'badge client', textContent: 'Changed by client' }), ' ', el('b', { textContent: title })),
        change.before && line('When shared', words(change.before)),
        line('Client', change.type === 'answer' ? change.answer : words(change.after)),
        moved && !decided && line('Yours now (accepting replaces it)', words(current)),
        change.type !== 'add' && change.before && !current && line('Note', 'You have since deleted this item. Accepting brings it back.'),
        decided ? el('p', { className: `decided ${decided}`, textContent: decided === 'accepted' ? '✓ Accepted' : '✕ Rejected' })
          : el('div', { className: 'row' },
            el('button', { type: 'button', className: 'btn primary', textContent: 'Accept', 'aria-label': `Accept: ${title}`, onclick: () => decide(true) }),
            el('button', { type: 'button', className: 'btn', textContent: 'Reject', 'aria-label': `Reject: ${title}`, onclick: () => decide(false) })));
    }));
    if (!changes.length) $('change-list').append(el('li', { textContent: 'The client sent this back without changes.' }));
  }

  $('changes-note').textContent = own
    ? 'These apply to your saved report only when you accept them.'
    : 'This browser has no saved copy of the original. Accepting a change saves this as a report.';
  render();
  $('changes').hidden = false;
  host.reveal($('changes'));
}

/* ---------- Routing ---------- */

const remembered = (data) => `briefready.code.${fingerprint(data)}`;

// Asks for the code until one opens the link.
function askForCode(data) {
  return new Promise((resolve, reject) => {
    const form = $('code-form');
    const submit = async (event) => {
      event.preventDefault();
      const code = cleanCode($('code-input').value);
      try {
        const payload = await decode(data, code);
        form.removeEventListener('submit', submit);
        $('code-gate').hidden = true;
        resolve({ payload, code });
      } catch (error) {
        if (error.reason !== 'code') { $('code-gate').hidden = true; reject(error); return; }
        $('code-status').textContent = code ? error.message : 'A code has 16 letters and numbers.';
      }
    };
    form.addEventListener('submit', submit);
    $('code-gate').hidden = false;
    $('code-input').focus();
  });
}

// Tries codes this browser already holds before asking.
async function unlock(data, known) {
  for (const code of known.filter(Boolean)) {
    try { return { payload: await decode(data, code), code }; } catch (error) {
      if (error.reason !== 'code') throw error;
    }
  }
  return askForCode(data);
}

export async function route(host) {
  addEventListener('hashchange', () => location.reload());
  const match = location.hash.match(/^#(share|back)=([\s\S]*)$/);
  if (!match) return;
  const [, kind, data] = match;
  document.body.classList.add('shared-mode');
  try {
    if (!globalThis.crypto?.subtle) throw new Error('no crypto');
    readLink(data);
    let tab = '';
    try { tab = sessionStorage.getItem(remembered(data)) || ''; } catch { /* ask again */ }
    const { payload, code } = await unlock(data, [tab, ...(kind === 'back' ? host.codes() : [])]);
    if (payload.kind !== kind) throw new LinkError('broken');
    try { sessionStorage.setItem(remembered(data), code); } catch { /* ask again next time */ }
    if (kind === 'share') clientView(payload, code, host);
    else {
      document.body.classList.remove('shared-mode');
      reviewView(payload, code, host);
    }
  } catch (error) {
    document.body.classList.add('shared-mode');
    $('link-error-text').textContent = error instanceof LinkError ? error.message
      : 'This browser could not open the link. Use an up-to-date browser and an https address.';
    $('link-error').hidden = false;
  }
}

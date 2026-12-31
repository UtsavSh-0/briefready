// Share links: the whole brief travels after the # in the URL, so there is no
// database and the data is never sent to the server. Everything read back from
// a link is untrusted: it is size-limited and rebuilt field by field.
import {
  CATEGORIES, MAX_REQUEST, MAX_QUESTIONS, DECISIONS, findQuote, findVague, questionText, vagueQuestion,
} from './core.js';

export const MAX_LINK = 30_000; // characters after the #
export const LONG_LINK = 8_000; // some chat and mail apps cut links beyond this
const MAX_BYTES = 200_000; // decompressed
const MAX_ITEMS = 80;

export class LinkError extends Error {
  constructor(reason) {
    super({
      big: 'This brief is too large for a link. Remove some items or shorten long answers, then try again.',
      code: 'That code does not open this link. Check the code. If it is correct, the link was changed or is not from the person who gave you the code.',
    }[reason] || 'This link is broken, incomplete or from an older version. Ask the sender for a new link.');
    this.reason = reason;
  }
}

/* ---------- Validation ---------- */

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const id = (v) => (typeof v === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(v) ? v : '');
const isCategory = (v) => CATEGORIES.some((c) => c.key === v);
const obj = (v) => v && typeof v === 'object' && !Array.isArray(v);

function cleanItem(raw, request) {
  if (!obj(raw) || !id(raw.id) || !isCategory(raw.category)) throw new LinkError('broken');
  const detail = str(raw.detail, 500);
  const quote = str(raw.quote, 500);
  let status = ['confirmed', 'unclear', 'missing'].includes(raw.status) ? raw.status : 'missing';
  if (!detail.trim()) status = 'missing';
  const item = {
    id: raw.id, category: raw.category, topic: str(raw.topic, 80), detail, status,
    // A quote is only kept if it really is in the request.
    quote: quote && findQuote(request, quote) ? quote : '',
    question: str(raw.question, 300), note: '', edited: raw.edited === true,
  };
  if (DECISIONS.some((d) => d.key === raw.gapKey)) item.gapKey = raw.gapKey;
  if (Array.isArray(raw.vague)) item.vague = raw.vague.slice(0, 10).map((w) => str(w, 30)).filter(Boolean);
  if (raw.byClient === true) item.byClient = true;
  return item;
}

function cleanList(list, max, map) {
  if (!Array.isArray(list)) throw new LinkError('broken');
  if (list.length > max) throw new LinkError('big');
  return list.map(map);
}

export function validate(data) {
  if (!obj(data) || data.v !== 1 || !['share', 'back'].includes(data.kind)) throw new LinkError('broken');
  const request = str(data.request, MAX_REQUEST);
  if (!request.trim() || data.request.length > MAX_REQUEST) throw new LinkError('broken');
  const items = cleanList(data.items, MAX_ITEMS, (i) => cleanItem(i, request));
  if (new Set(items.map((i) => i.id)).size !== items.length) throw new LinkError('broken');
  const questions = cleanList(data.questions, MAX_QUESTIONS, (q) => {
    if (!obj(q)) throw new LinkError('broken');
    return { text: str(q.text, 300), itemId: id(q.itemId) };
  });
  const out = { v: 1, kind: data.kind, rid: id(data.rid), request, items, questions };
  if (data.kind === 'back') out.client = cleanClient(data.client, request);
  return out;
}

export function cleanClient(client, request) {
  if (!obj(client)) throw new LinkError('broken');
  const items = cleanList(client.items, MAX_ITEMS + 30, (i) => cleanItem(i, request));
  if (new Set(items.map((i) => i.id)).size !== items.length) throw new LinkError('broken');
  return { items, answers: cleanList(client.answers, MAX_QUESTIONS, (a) => str(a, 1000)) };
}

/* ---------- Encoding ---------- */

async function pipe(bytes, stream, limit = Infinity) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) { await reader.cancel(); throw new LinkError('big'); }
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}

// Links are encrypted and tamper-checked with AES-GCM. The code that opens them
// is never part of the link: it is sent separately. Without it a link cannot be
// read, altered or made up.
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // no I, L, O or U
const VERSION = 2;

/** A random 80-bit code, written XXXX-XXXX-XXXX-XXXX. */
export function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => ALPHABET[b % 32]).join('').match(/.{4}/g).join('-');
}

/** Forgives case, spaces, dashes and look-alike letters. '' if it cannot be a code. */
export function cleanCode(text) {
  const c = String(text).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  return c.length === 16 && [...c].every((ch) => ALPHABET.includes(ch)) ? c.match(/.{4}/g).join('-') : '';
}

// The code is random, not a chosen password, so no slow key stretching is needed.
async function keyFor(code, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(cleanCode(code)), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('briefready-link') },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function encode(payload, code) {
  validate(payload); // never produce a link that cannot be opened
  if (!cleanCode(code)) throw new LinkError('code');
  const json = new TextEncoder().encode(JSON.stringify(payload));
  if (json.length > MAX_BYTES) throw new LinkError('big');
  const packed = await pipe(json, new CompressionStream('deflate-raw'));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyFor(code, salt), packed));
  let binary = '';
  for (const b of [VERSION, ...salt, ...iv, ...sealed]) binary += String.fromCharCode(b);
  const text = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  if (text.length > MAX_LINK) throw new LinkError('big');
  return text;
}

/** Throws if the text is not a link at all, before anyone is asked for a code. */
export function readLink(text) {
  if (text.length > MAX_LINK) throw new LinkError('big');
  if (!/^[A-Za-z0-9_-]+$/.test(text)) throw new LinkError('broken');
  let binary;
  try { binary = atob(text.replace(/-/g, '+').replace(/_/g, '/')); } catch { throw new LinkError('broken'); }
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  if (bytes.length < 46 || bytes[0] !== VERSION) throw new LinkError('broken');
  return bytes;
}

export async function decode(text, code) {
  const bytes = readLink(text);
  if (!cleanCode(code)) throw new LinkError('code');
  let packed;
  try {
    packed = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(17, 29) },
      await keyFor(code, bytes.slice(1, 17)), bytes.slice(29));
  } catch {
    throw new LinkError('code'); // wrong code, or the link was changed
  }
  try {
    const json = await pipe(new Uint8Array(packed), new DecompressionStream('deflate-raw'), MAX_BYTES);
    return validate(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(json)));
  } catch (error) {
    throw error instanceof LinkError ? error : new LinkError('broken');
  }
}

export function sharePayload(report, questions) {
  const used = new Set();
  return {
    v: 1, kind: 'share', rid: report.id, request: report.request,
    // Internal notes stay with the freelancer.
    items: report.items.map(({ note, ...item }) => ({ ...item, topic: item.topic.slice(0, 80), detail: item.detail.slice(0, 500) })),
    questions: questions.map((text) => text.trim()).filter(Boolean).slice(0, MAX_QUESTIONS).map((text) => {
      const item = report.items.find((i) => i.status !== 'confirmed' && !used.has(i.id) && questionText(i) === text);
      if (item) used.add(item.id);
      return { text: text.slice(0, 300), itemId: item?.id || '' };
    }),
  };
}

/* ---------- The client's changes ---------- */

/** What an item becomes once the client's wording is taken. Vague stays Unclear. */
export function clientEdit(item, { topic, detail }) {
  const next = { ...item, topic: topic.trim() || item.topic, byClient: true, edited: true };
  const rewritten = detail.trim() !== item.detail.trim();
  const words = [...new Set(findVague(`${next.topic}\n${detail}`).map((v) => v.word.toLowerCase()))];
  if (rewritten) Object.assign(next, { detail: detail.trim(), quote: '', note: '', question: '', vague: [] });
  if (!next.detail.trim()) next.status = 'missing';
  else if (words.length) Object.assign(next, { status: 'unclear', vague: words, question: vagueQuestion(words.join(', '), words) });
  else if (rewritten) next.status = 'confirmed';
  return next;
}

const differs = (a, b) => a.topic.trim() !== b.topic.trim() || a.detail.trim() !== b.detail.trim();
function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}
export const fingerprint = hash;

export function diff(payload) {
  const base = new Map(payload.items.map((i) => [i.id, i]));
  const changes = [];
  const edited = new Set();
  for (const item of payload.client.items) {
    const before = base.get(item.id);
    if (before && !differs(before, item)) continue;
    if (!before && !item.topic.trim() && !item.detail.trim()) continue;
    if (before) edited.add(item.id);
    changes.push({ type: before ? 'edit' : 'add', id: item.id, category: item.category, before, after: item,
      key: hash(`${item.id}\n${item.topic}\n${item.detail}`) });
  }
  payload.client.answers.forEach((answer, i) => {
    const q = payload.questions[i];
    if (!q || !answer.trim()) return;
    const itemId = base.has(q.itemId) && !edited.has(q.itemId) ? q.itemId : '';
    changes.push({ type: 'answer', question: q.text, itemId, before: base.get(itemId), answer: answer.trim(),
      key: hash(`q${i}\n${q.text}\n${answer}`) });
  });
  return changes;
}

/** Applies one accepted change to a report and returns the new report. */
export function applyChange(report, change) {
  const next = { ...report, items: [...report.items], answers: [...(report.answers || [])] };
  const at = next.items.findIndex((i) => i.id === (change.type === 'answer' ? change.itemId : change.id));
  const put = (item) => {
    const order = CATEGORIES.map((c) => c.key);
    if (at >= 0) next.items[at] = item;
    else next.items.push(item);
    next.items.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  };
  if (change.type === 'answer') {
    if (at >= 0) put(clientEdit(next.items[at], { topic: next.items[at].topic, detail: change.answer }));
    else next.answers.push({ question: change.question, answer: change.answer });
    if (next.questionsOverride) next.questionsOverride = next.questionsOverride.filter((q) => q.trim() !== change.question.trim());
    return next;
  }
  const current = at >= 0 ? next.items[at]
    : { id: change.id, category: change.category, topic: '', detail: '', status: 'missing', quote: '', question: '', note: '' };
  const taken = change.type === 'add' && at >= 0;
  const item = clientEdit(current, change.after);
  if (taken) { // an id clash: keep both
    next.items.push({ ...clientEdit({ ...current, detail: '', topic: '', quote: '' }, change.after), id: `${change.id}-${change.key}`.slice(0, 40) });
    return next;
  }
  put(item);
  return next;
}

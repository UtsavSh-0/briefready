import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import { createCipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { checkQuotes, findGaps, buildQuestions, buildBrief } from '../public/shared/core.js';
import { encode, decode, newCode, cleanCode, sharePayload, diff, applyChange, clientEdit, MAX_LINK } from '../public/shared/share.js';
import { EXAMPLES } from '../public/examples.js';

const request = EXAMPLES[2];
const items = findGaps(request, checkQuotes(request, [
  { category: 'deliverables', topic: 'Poster', status: 'confirmed', detail: 'A poster', quote: 'a poster', question: '' },
]));
const report = { id: 'r1', request, items };
const questions = buildQuestions(items, request);
const payload = () => structuredClone(sharePayload(report, questions));
const back = (mutate) => {
  const p = payload();
  p.kind = 'back';
  p.client = { items: structuredClone(p.items), answers: p.questions.map(() => '') };
  mutate(p.client, p);
  return p;
};
const BUDGET = questions.findIndex((q) => /budget/.test(q));
const CODE = newCode();
const open = (link) => decode(link, CODE);
// Builds a properly encrypted link around any content, as a code holder could.
const pack = (value) => {
  const raw = deflateRawSync(Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)));
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = Buffer.from(hkdfSync('sha256', CODE, salt, 'briefready-link', 32));
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([Buffer.from([2]), salt, iv, cipher.update(raw), cipher.final(), cipher.getAuthTag()]).toString('base64url');
};

test('a link round-trips request, items and questions, including non-English text', async () => {
  const p = payload();
  p.items[0].detail = 'पोस्टर — “fête” 🎉';
  const out = await open(await encode(p, CODE));
  assert.equal(out.request, request);
  assert.equal(out.items[0].detail, p.items[0].detail);
  assert.deepEqual(out.questions, p.questions);
});

test('internal notes are not shared, and most questions are linked to an item', () => {
  assert.ok(payload().items.every((i) => !('note' in i)));
  assert.ok(payload().questions.filter((q) => q.itemId).length >= 5);
});

test('broken links are refused', async () => {
  const good = await encode(payload(), CODE);
  const bad = ['', 'abc', '!!!', good.slice(0, 40), deflateRawSync('old').toString('base64url'), pack('not json'), pack(null), pack([]), pack({ v: 2 }),
    pack({ ...payload(), request: '' }), pack({ ...payload(), request: 'x'.repeat(5001) }),
    pack({ ...payload(), items: [{ id: '"><img>', category: 'dates' }] }),
    pack({ ...payload(), items: [{ id: 'a', category: '__proto__' }] }),
    pack({ ...payload(), kind: 'back' })];
  for (const link of bad) await assert.rejects(open(link), { reason: 'broken' }, link.slice(0, 30));
});

test('oversized links are refused, including compression bombs', async () => {
  await assert.rejects(open('A'.repeat(MAX_LINK + 1)), { reason: 'big' });
  await assert.rejects(open(pack('x'.repeat(2_000_000))), { reason: 'big' });
  await assert.rejects(open(pack({ ...payload(), items: Array(500).fill(payload().items[0]) })), { reason: 'big' });
});

test('link content cannot forge a quote, a status or extra fields', async () => {
  const p = payload();
  Object.assign(p.items[0], { quote: 'words never said', status: 'confirmed', detail: '', onclick: 'x' });
  const [item] = (await open(pack(p))).items;
  assert.deepEqual([item.quote, item.status, item.onclick], ['', 'missing', undefined]);
});

test('only real changes are listed: edits, additions and answers', () => {
  assert.deepEqual(diff(back(() => {})), []);
  const changes = diff(back((client, p) => {
    client.items[0].detail = 'Two posters';
    client.items.push({ id: 'c1', category: 'features', topic: 'RSVP', detail: 'RSVP button', status: 'missing' });
    client.items.push({ id: 'c2', category: 'features', topic: ' ', detail: '', status: 'missing' });
    client.answers[BUDGET] = 'About $500';
    assert.ok(p.questions[BUDGET].text.includes('budget'));
  }));
  assert.deepEqual(changes.map((c) => c.type), ['edit', 'add', 'answer']);
});

test('accepting applies one change and leaves the original report untouched', () => {
  const original = structuredClone(report);
  const [edit, add] = diff(back((client) => {
    client.items[0].detail = 'Two posters';
    client.items.push({ id: 'c1', category: 'features', topic: 'RSVP', detail: 'RSVP button', status: 'missing' });
  }));
  const next = applyChange(report, edit);
  const changed = next.items.find((i) => i.id === edit.id);
  assert.deepEqual([changed.detail, changed.status, changed.quote, changed.byClient], ['Two posters', 'confirmed', '', true]);
  assert.ok(!next.items.some((i) => i.id === 'c1'));
  assert.equal(applyChange(next, add).items.find((i) => i.id === 'c1').byClient, true);
  assert.deepEqual(report, original);
});

test('a vague reply from the client stays Unclear', () => {
  const item = clientEdit(items[0], { topic: 'Poster', detail: 'Something modern' });
  assert.equal(item.status, 'unclear');
  assert.match(item.question, /modern/);
});

test('an answer fills its item; an unlinked answer is kept for the brief', () => {
  const [budget] = diff(back((client) => { client.answers[BUDGET] = '$500'; }));
  const next = applyChange(report, budget);
  assert.equal(next.items.find((i) => i.id === budget.itemId).status, 'confirmed');
  assert.ok(!buildQuestions(next.items, request).some((q) => /budget/.test(q)));
  const loose = applyChange(report, { ...budget, itemId: '', question: 'Extra?', answer: 'Yes' });
  assert.match(buildBrief(loose.items, loose.answers), /CLIENT ANSWERS\n- Extra\? Yes/);
});

test('the link reveals nothing and opens only with its code', async () => {
  const link = await encode(payload(), CODE);
  const bytes = Buffer.from(link, 'base64url');
  assert.ok(!bytes.includes('festival') && !bytes.includes(CODE));
  assert.equal((await decode(link, CODE.toLowerCase().replaceAll('-', ' '))).request, request);
  for (const wrong of [newCode(), '', 'password']) await assert.rejects(decode(link, wrong), { reason: 'code' });
  assert.notEqual(await encode(payload(), CODE), link);
});

test('a changed or made-up link is refused', async () => {
  const bytes = Buffer.from(await encode(payload(), CODE), 'base64url');
  for (const at of [1, 20, 40, bytes.length - 1]) {
    const copy = Buffer.from(bytes);
    copy[at] ^= 1;
    await assert.rejects(decode(copy.toString('base64url'), CODE), { reason: 'code' });
  }
  const forged = await encode(payload(), newCode()); // a stranger's link
  await assert.rejects(decode(forged, CODE), { reason: 'code' });
});

test('codes are random and forgiving to type', () => {
  assert.match(newCode(), /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){3}$/);
  assert.equal(new Set(Array.from({ length: 50 }, newCode)).size, 50);
  assert.equal(cleanCode('oil0-0000-0000-0000'), '0110-0000-0000-0000');
});

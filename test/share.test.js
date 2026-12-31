import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import { checkQuotes, findGaps, buildQuestions, buildBrief } from '../public/shared/core.js';
import { encode, decode, sharePayload, diff, applyChange, clientEdit, MAX_LINK } from '../public/shared/share.js';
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
const pack = (value) => deflateRawSync(Buffer.from(typeof value === 'string' ? value : JSON.stringify(value))).toString('base64url');

test('a link round-trips request, items and questions, including non-English text', async () => {
  const p = payload();
  p.items[0].detail = 'पोस्टर — “fête” 🎉';
  const out = await decode(await encode(p));
  assert.equal(out.request, request);
  assert.equal(out.items[0].detail, p.items[0].detail);
  assert.deepEqual(out.questions, p.questions);
});

test('internal notes are not shared, and most questions are linked to an item', () => {
  assert.ok(payload().items.every((i) => !('note' in i)));
  assert.ok(payload().questions.filter((q) => q.itemId).length >= 5);
});

test('broken links are refused', async () => {
  const good = await encode(payload());
  const bad = ['', 'abc', '!!!', good.slice(0, 60), pack('not json'), pack(null), pack([]), pack({ v: 2 }),
    pack({ ...payload(), request: '' }), pack({ ...payload(), request: 'x'.repeat(5001) }),
    pack({ ...payload(), items: [{ id: '"><img>', category: 'dates' }] }),
    pack({ ...payload(), items: [{ id: 'a', category: '__proto__' }] }),
    pack({ ...payload(), kind: 'back' })];
  for (const link of bad) await assert.rejects(decode(link), { reason: 'broken' }, link.slice(0, 30));
});

test('oversized links are refused, including compression bombs', async () => {
  await assert.rejects(decode('A'.repeat(MAX_LINK + 1)), { reason: 'big' });
  await assert.rejects(decode(pack('x'.repeat(2_000_000))), { reason: 'big' });
  await assert.rejects(decode(pack({ ...payload(), items: Array(500).fill(payload().items[0]) })), { reason: 'big' });
});

test('link content cannot forge a quote, a status or extra fields', async () => {
  const p = payload();
  Object.assign(p.items[0], { quote: 'words never said', status: 'confirmed', detail: '', onclick: 'x' });
  const [item] = (await decode(pack(p))).items;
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

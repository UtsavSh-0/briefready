import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  findQuote, findVague, openPoints, checkQuotes, findGaps, editItem, buildBrief, buildQuestions,
  buildChecklist, formatQuestions, itemLine, TBC, MAX_QUESTIONS,
} from '../public/shared/core.js';
import { EXAMPLES } from '../public/examples.js';

const REQ = `Hi, we're a small bakery and need a modern website.
It should have an online   order form and a photo gallery.
We’d like it soon. I will send the photos.`;

const ai = (over) => ({ category: 'features', topic: 'T', detail: 'D', status: 'confirmed',
  quote: 'photo gallery', question: '', ...over });
const run = (request, list) => findGaps(request, checkQuotes(request, list));

test('exact quote is found with original offsets', () => {
  const m = findQuote(REQ, 'online order form');
  assert.equal(REQ.slice(m.start, m.end), 'online   order form');
});

test('curly and straight apostrophes match', () => {
  assert.ok(findQuote(REQ, "We'd like it soon"));
});

test('rejects paraphrases, case changes, part words and empty quotes', () => {
  for (const q of ['order online form', 'Photo Gallery', 'hoto gallery', 'photo galler', '', ' ', '.', null, 42]) {
    assert.equal(findQuote(REQ, q), null, String(q));
  }
});

test('a later whole-word match is used when the first is inside a word', () => {
  const m = findQuote('category page for one cat', 'cat');
  assert.equal(m.start, 22);
});

for (const status of ['confirmed', 'unclear']) {
  test(`${status} item without a real quote becomes missing and loses its detail`, () => {
    for (const quote of ['payment gateway', '']) {
      const [item] = checkQuotes(REQ, [ai({ status, quote, detail: 'Stripe payments' })]);
      assert.equal(item.status, 'missing');
      assert.equal(item.detail, '');
      assert.equal(item.quote, '');
    }
  });
}

test('missing items never keep AI detail', () => {
  const [item] = checkQuotes(REQ, [ai({ status: 'missing', detail: '$500', quote: 'bakery' })]);
  assert.deepEqual([item.detail, item.quote], ['', '']);
});

test('empty detail never counts as confirmed', () => {
  const [item] = checkQuotes(REQ, [ai({ detail: '  ' })]);
  assert.equal(item.status, 'unclear');
  assert.equal(editItem({ ...item, status: 'confirmed' }, { detail: '' }).status, 'missing');
  assert.equal(editItem({ ...item, detail: '' }, { status: 'confirmed' }).status, 'missing');
});

test('numbers that are not in the quote are not accepted', () => {
  const [item] = checkQuotes(REQ, [ai({ detail: 'Gallery with 20 photos' })]);
  assert.equal(item.status, 'unclear');
  assert.equal(item.detail, 'photo gallery');
  const [ok] = checkQuotes('We need five pages.', [ai({ detail: '5 pages', quote: 'five pages' })]);
  assert.equal(ok.status, 'confirmed');
});

test('junk AI output is ignored safely', () => {
  assert.deepEqual(checkQuotes(REQ, null), []);
  assert.deepEqual(checkQuotes(REQ, [null, 5, 'x', { category: 'nope' }]), []);
});

test('vague words are found as whole words only', () => {
  assert.deepEqual(findVague(REQ).map((v) => v.word), ['modern', 'soon']);
  assert.deepEqual(findVague('a modernist sooner handsome'), []);
});

test('a vague date cannot stay confirmed', () => {
  const items = run(REQ, [ai({ category: 'dates', topic: 'Deadline', detail: 'Soon', quote: 'like it soon' })]);
  const date = items.find((i) => i.category === 'dates');
  assert.equal(date.status, 'unclear');
  assert.deepEqual(date.vague, ['soon']);
});

test('budget and pages are flagged when the request never mentions them', () => {
  const items = run(REQ, []);
  for (const topic of ['Budget', 'Pages or screens', 'Acceptance criteria', 'Who approves the work']) {
    assert.equal(items.find((i) => i.topic === topic)?.status, 'missing', topic);
  }
  // Only the requested website and "I will send the photos" are settled.
  assert.deepEqual(items.filter((i) => i.status === 'confirmed').map((i) => i.quote), ['website', 'I will send the photos']);
});

test('a budget the AI skipped is surfaced as unclear with an exact quote', () => {
  const request = 'Make us a site. Our budget is $900. Thanks';
  const item = run(request, []).find((i) => i.topic === 'Budget');
  assert.equal(item.status, 'unclear');
  assert.ok(findQuote(request, item.quote));
});

test('a covered decision is not added twice', () => {
  const request = 'Budget is $900.';
  const items = run(request, [ai({ category: 'constraints', topic: 'Budget', detail: '$900', quote: '$900' })]);
  assert.equal(items.filter((i) => /budget/i.test(i.topic)).length, 1);
});

test('a go-live date counts as the deadline, an unrelated date does not', () => {
  const request = 'We want it live before the holidays. We met on Monday.';
  const date = (topic, quote) => ai({ category: 'dates', topic, detail: quote, quote, status: 'unclear' });
  const live = run(request, [date('Go-live', 'live before the holidays')]);
  assert.equal(live.filter((i) => i.category === 'dates').length, 1);
  const met = run(request, [date('Kick-off', 'met on Monday')]);
  assert.ok(met.some((i) => i.topic === 'Deadline' && i.status === 'missing'));
});

test('questions are capped, prioritised and drop settled items', () => {
  const items = run(REQ, []);
  const questions = buildQuestions(items, REQ);
  assert.equal(questions.length, MAX_QUESTIONS);
  assert.match(questions[0], /budget/);
  assert.ok(!questions.some((q) => /exactly should we deliver/.test(q)));
  const settled = items.map((i) => (i.topic === 'Budget'
    ? editItem(i, { detail: '$900', status: 'confirmed' }) : i));
  assert.ok(!buildQuestions(settled, REQ).some((q) => /budget/.test(q)));
});

test('brief marks every unsettled field and has all sections', () => {
  const brief = buildBrief(run(REQ, [ai({ detail: 'Photo gallery' })]));
  assert.match(brief, /- Photo gallery\n/);
  assert.match(brief, new RegExp(`- ${TBC}: Budget`));
  for (const h of ['DELIVERABLES', 'FEATURES', 'CONSTRAINTS', 'DATES', 'RESPONSIBILITIES', 'CONTENT', 'DEFINITION OF DONE']) {
    assert.ok(brief.includes(h), h);
  }
  assert.match(buildBrief([]), /DELIVERABLES\n- None confirmed yet/);
  assert.equal(itemLine({ topic: 'X', detail: '', status: 'confirmed' }), `${TBC}: X`);
});

test('checklist keeps ticks, rewording, removals and custom entries', () => {
  const items = run(REQ, [ai({ detail: 'Photo gallery' }), ai({ detail: 'Order form', quote: 'order form' })]);
  const [a, b] = buildChecklist(items);
  const list = buildChecklist(items, { [a.id]: { done: true, text: 'Mine' }, [b.id]: { removed: true } },
    [{ id: 'c1', text: 'Extra', done: false }]);
  assert.deepEqual([list[0].text, list[0].done], ['Mine', true]);
  assert.ok(!list.some((e) => e.id === b.id));
  assert.equal(list.at(-1).text, 'Extra');
});

test('copied questions are numbered and blank ones dropped', () => {
  assert.equal(formatQuestions(['A?', ' ', 'B?']), '1. A?\n2. B?');
});

/* ---------- Event campaign example ---------- */
const EVENT = EXAMPLES[2];
// What a model might return, including the mistakes the code has to correct.
const eventAI = [
  ai({ category: 'deliverables', topic: 'Poster', detail: 'A poster', quote: 'a poster' }),
  ai({ category: 'deliverables', topic: 'Social graphics', detail: 'Social media graphics', quote: 'a set of social media graphics' }),
  ai({ category: 'deliverables', topic: 'Email invite', detail: 'Email invite', quote: 'an email invite' }),
  ai({ category: 'dates', topic: 'Festival date', detail: '14 March', quote: 'on 14 March' }),
  ai({ category: 'constraints', topic: 'Fresh feel', detail: 'Feels fresh', quote: 'feel fresh and fun' }),
  ai({ category: 'constraints', topic: 'Fun feel', detail: 'Feels fun', quote: 'fresh and fun' }),
  ai({ category: 'content', topic: 'Text, images and logo', status: 'missing', quote: '', question: 'Who provides the text, images and logo?' }),
  ai({ category: 'deliverables', topic: 'Pages', status: 'missing', quote: '', question: 'How many pages are needed?' }),
];
const event = () => run(EVENT, eventAI);

test('event: a vague phrase is one Unclear item, left out of the brief, with a question', () => {
  const items = event();
  const vague = items.filter((i) => /fresh|fun/i.test(`${i.quote} ${i.topic}`));
  assert.equal(vague.length, 1);
  assert.equal(vague[0].status, 'unclear');
  const [settled, open] = buildBrief(items).split('OPEN POINTS');
  assert.doesNotMatch(settled, /fresh|fun/i);
  assert.match(open, /fresh/i);
  assert.equal(buildQuestions(items, EVENT).filter((q) => /fresh|fun/.test(q)).length, 1);
});

test('event: the fresh-and-fun question is near the top, even if the AI misses the phrase', () => {
  for (const list of [eventAI, eventAI.filter((i) => !/fresh/.test(i.quote)), []]) {
    const questions = buildQuestions(run(EVENT, list), EVENT);
    const at = questions.findIndex((q) => q.includes('“feel fresh and fun”'));
    assert.ok(at >= 0 && at < 3, `position ${at}: ${questions.join(' | ')}`);
  }
});

test('event: text has a provider, so only images and logo are asked about', () => {
  for (const list of [eventAI, []]) {
    const items = run(EVENT, list);
    assert.ok(items.some((i) => i.status === 'confirmed' && /write the text/.test(i.quote)));
    const questions = buildQuestions(items, EVENT).join('\n');
    assert.match(questions, /Who provides the images and logo/);
    assert.doesNotMatch(questions, /provides the text|writes the text/);
  }
});

test('event: no question about pages or screens', () => {
  for (const list of [eventAI, []]) {
    const items = run(EVENT, list);
    assert.doesNotMatch(buildQuestions(items, EVENT).join(' '), /pages|screens/i);
    assert.ok(!items.some((i) => /pages|screens/i.test(i.topic)));
  }
});

test('websites and apps are still asked about pages or screens', () => {
  for (const request of ['We need a website.', 'Build us a booking app.']) {
    assert.ok(run(request, []).some((i) => i.topic === 'Pages or screens'), request);
  }
});

test('event: unsettled entries are open points, not deliverables or tasks', () => {
  const items = event();
  const [settled, open] = buildBrief(items).split('OPEN POINTS');
  assert.ok(!settled.includes(TBC));
  assert.match(settled, /DELIVERABLES\n- A poster/);
  assert.match(open, new RegExp(`${TBC}: Budget`));
  assert.ok(buildChecklist(items).every((e) => !e.text.includes(TBC)));
  assert.ok(openPoints(items).every((line) => line.startsWith(TBC)));
});

test('every listed vague word forces Unclear, in the quote or in the text', () => {
  for (const word of ['fresh', 'fun', 'modern', 'simple', 'quickly', 'ASAP']) {
    const request = `About the ${word} poster. About a flyer.`;
    const [byQuote] = run(request, [ai({ detail: 'Poster', quote: `${word} poster` })]).filter((i) => i.topic === 'T');
    const [byText] = run(request, [ai({ detail: `A ${word} flyer`, quote: 'a flyer' })]).filter((i) => i.topic === 'T');
    assert.equal(byQuote.status, 'unclear', word);
    assert.equal(byText.status, 'unclear', word);
  }
});

test('a vague adjective on a requested deliverable leaves the deliverable Confirmed', () => {
  const request = 'We want a simple booking app';
  const answers = [
    [],
    [{ category: 'deliverables', topic: 'Booking app', detail: 'A simple booking app', quote: 'simple booking app', status: 'unclear' }],
    [{ category: 'deliverables', topic: 'Simple app', detail: request, quote: request, status: 'confirmed' },
      { category: 'constraints', topic: 'Style', detail: 'simple', quote: 'simple', status: 'unclear' }],
  ];
  for (const aiItems of answers) {
    const items = findGaps(request, checkQuotes(request, aiItems));
    const made = items.filter((i) => i.category === 'deliverables' && i.quote);
    assert.deepEqual(made.map((i) => [i.quote, i.detail, i.status]), [['booking app', 'booking app', 'confirmed']]);
    const vague = items.filter((i) => i.status === 'unclear');
    assert.deepEqual(vague.map((i) => i.quote), ['simple']);
    assert.ok(buildQuestions(items, request).some((q) => q.includes('“simple”')));
    assert.ok(!buildQuestions(items, request).some((q) => q.startsWith('What exactly should we deliver')));
    assert.match(buildBrief(items), /DELIVERABLES\n- booking app\n/);
  }

  const others = [['Build us a modern, fun website for our gym.', 'website', 'modern, fun'],
    ['I need a beautiful landing page.', 'landing page', 'beautiful']];
  for (const [text, noun, adjective] of others) {
    const items = findGaps(text, []);
    assert.ok(items.some((i) => i.quote === noun && i.status === 'confirmed' && i.category === 'deliverables'), text);
    assert.ok(items.some((i) => i.quote === adjective && i.status === 'unclear'), text);
  }

  // Not clearly requested: nothing is confirmed on the client's behalf.
  for (const text of ['Maybe we need a simple app.', 'We do not want a simple website.',
    'Do you think we need a modern app?', 'We want a simple app or website.', 'We want a simple app icon.']) {
    assert.ok(!findGaps(text, []).some((i) => i.category === 'deliverables' && i.status === 'confirmed'), text);
  }
});

// Pure logic shared by the server and the browser: quote checking, gap
// finding, questions, checklist and brief building. No DOM, no network.

export const MAX_REQUEST = 5000;
export const MAX_QUESTIONS = 7;
export const TBC = 'To be confirmed';

export const CATEGORIES = [
  { key: 'deliverables', label: 'Deliverables' },
  { key: 'features', label: 'Features' },
  { key: 'constraints', label: 'Constraints' },
  { key: 'dates', label: 'Dates' },
  { key: 'responsibilities', label: 'Responsibilities' },
  { key: 'content', label: 'Content' },
  { key: 'done', label: 'Definition of done' },
];
export const STATUS_LABELS = { confirmed: 'Confirmed', unclear: 'Unclear', missing: 'Missing' };

/* ---------- Quote checking ---------- */

// Only whitespace and typographic quote/dash style are forgiven. Words,
// spelling and capitals must match. `map[i]` is the original index of the
// i-th normalised character, so matches can be highlighted in the original.
export function normaliseWithMap(text) {
  let out = '';
  const map = [];
  for (let i = 0; i < text.length; i++) {
    let c = text[i];
    if (/\s/.test(c)) {
      if (!out || out.endsWith(' ')) continue;
      c = ' ';
    } else if (/[\u2018\u2019\u02BC]/.test(c)) c = "'";
    else if (/[\u201C\u201D]/.test(c)) c = '"';
    else if (/[\u2013\u2014]/.test(c)) c = '-';
    out += c;
    map.push(i);
  }
  return { out, map };
}

const isWordChar = (c) => c !== undefined && /[\p{L}\p{N}]/u.test(c);

/** Returns {start, end} in the original text, or null. */
export function findQuote(request, quote) {
  if (typeof quote !== 'string') return null;
  const needle = normaliseWithMap(quote).out.trim();
  if (needle.length < 2 || !/[\p{L}\p{N}]/u.test(needle)) return null;
  const { out, map } = normaliseWithMap(request);
  for (let at = out.indexOf(needle); at !== -1; at = out.indexOf(needle, at + 1)) {
    const end = at + needle.length;
    // Reject matches that begin or end in the middle of a word.
    if (isWordChar(needle[0]) && isWordChar(out[at - 1])) continue;
    if (isWordChar(needle.at(-1)) && isWordChar(out[end])) continue;
    return { start: map[at], end: map[end - 1] + 1 };
  }
  return null;
}

/* ---------- Vague wording ---------- */

const VAGUE_TERMS = [
  'as soon as possible', 'asap', 'soon', 'sometime', 'eventually', 'quickly', 'urgent',
  'modern', 'nice', 'clean', 'sleek', 'fresh', 'cool', 'professional', 'beautiful', 'attractive',
  'simple', 'basic', 'easy', 'user-friendly', 'user friendly', 'intuitive', 'seamless', 'robust',
  'better', 'improve', 'improved', 'good', 'great', 'premium',
  'some', 'a few', 'a couple of', 'several', 'various', 'etc', 'and so on', 'stuff', 'things',
  'maybe', 'probably', 'possibly', 'if possible', 'nice to have', 'flexible', 'not sure',
  'cheap', 'affordable', 'reasonable', 'not too expensive', 'small budget', 'pop', 'fast', 'fun',
];
const VAGUE_RE = new RegExp(
  `(?<![\\p{L}\\p{N}-])(${[...VAGUE_TERMS].sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/ /g, '\\s+')).join('|')})(?![\\p{L}\\p{N}-])`, 'giu');

export function findVague(text) {
  return [...String(text).matchAll(VAGUE_RE)].map((m) => ({
    word: m[0], start: m.index, end: m.index + m[0].length,
  }));
}

/* ---------- Decisions every brief needs ---------- */

// `detect` finds the topic in the client's own words. It is deliberately
// narrow: a false "found" would hide a real gap.
export const DECISIONS = [
  { key: 'deliverable', category: 'deliverables', topic: 'Main deliverable', priority: 1,
    detect: null,
    question: 'What exactly should we deliver (for example a website, an app or a design)?' },
  { key: 'budget', category: 'constraints', topic: 'Budget', priority: 2,
    detect: /\bbudget\b|[$€£₹]\s?\d|\b(?:rs\.?|inr|usd|eur|gbp)\s?\d|\d[\d,.]*\s?(?:k\s)?(?:usd|eur|gbp|inr|dollars|rupees|euros|pounds|lakhs?)\b/i,
    question: 'What budget or price range should we plan for?' },
  { key: 'deadline', category: 'dates', topic: 'Deadline', priority: 3,
    detect: /\bdeadline\b|\bdue\b|\blaunch(?:ed|ing)?\s+(?:by|on|in|before|date)\b|\b(?:by|before)\s+(?:the\s+)?(?:next\s+|end\s+of\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day\b|\b(?:january|february|march|april|june|july|august|september|october|november|december)\b|\b(?:by|before|in)\s+(?:may|q[1-4])\b|\b(?:next|this|end of the)\s+(?:week|month|quarter|year)\b|\bin\s+\w+\s+(?:days|weeks|months)\b|\basap\b|\bas soon as possible\b/i,
    question: 'What date does this need to be finished or launched by?' },
  { key: 'pages', category: 'deliverables', topic: 'Pages or screens', priority: 5,
    detect: /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[\s-]+(?:web\s?)?(?:pages?|screens?)\b|\b(?:home|about|contact|landing|pricing|product|services?)\s+(?:page|screen)\b|\bsingle[\s-]page\b|\bone[\s-]pager\b/i,
    question: 'Which pages or screens are needed, and how many?' },
  { key: 'features', category: 'features', topic: 'Required features', priority: 8,
    detect: null,
    question: 'Which features must it have at launch?' },
  { key: 'done', category: 'done', topic: 'Acceptance criteria', priority: 4,
    detect: /\b(?:sign[\s-]?off|acceptance criteria|definition of done|considered (?:done|complete|finished)|success (?:means|looks like))\b/i,
    question: 'How will we both know the work is finished and accepted?' },
  { key: 'content', category: 'content', topic: 'Text and images', priority: 6,
    detect: /\b(?:we(?:'ll| will| can)?|you(?:'ll| will| can)?)\s+(?:provide|send|supply|write|share)\b[^.!?\n]*\b(?:text|copy|content|photos?|images?|pictures|logo)\b/i,
    question: 'Who provides the text, images and logo, and when?' },
  { key: 'approver', category: 'responsibilities', topic: 'Who approves the work', priority: 7,
    detect: /\b(?:approve[sd]?|approval|approver|sign[\s-]?off|final say|point of contact|decision[\s-]maker)\b/i,
    question: 'Who gives feedback and final approval?' },
];

// Does an extracted item speak to this decision?
function covers(decision, item) {
  if (item.category !== decision.category) {
    // Budget is sometimes filed elsewhere; accept it by topic.
    if (!(decision.key === 'budget' && /budget/i.test(item.topic))) return false;
  }
  const hay = `${item.topic} ${item.quote} ${item.detail}`;
  switch (decision.key) {
    case 'budget': return /budget|price range|spend/i.test(item.topic) || decision.detect.test(hay);
    case 'deadline': return /deadline|\bdue\b|launch|\blive\b|deliver|timeline|finish|ready|complet/i.test(`${item.topic} ${item.quote}`)
      || decision.detect.test(hay);
    case 'pages': return /\bpages?\b|\bscreens?\b|one[\s-]pager/i.test(hay);
    case 'approver': return /approv|sign[\s-]?off|contact|decision/i.test(hay);
    default: return true;
  }
}

function sentenceAround(text, index) {
  let start = index;
  while (start > 0 && !/[.!?\n]/.test(text[start - 1])) start--;
  let end = index;
  while (end < text.length && !/[.!?\n]/.test(text[end])) end++;
  return text.slice(start, end).trim().slice(0, 240);
}

/* ---------- Building items from the AI answer ---------- */

const clip = (v, n) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '');

const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12 };
function numbersIn(s) {
  const digits = s.toLowerCase().replace(/(\d),(?=\d)/g, '$1')
    .replace(/\b[a-z]+\b/g, (w) => (Object.hasOwn(NUMBER_WORDS, w) && w !== 'one' ? NUMBER_WORDS[w] : w));
  return digits.match(/\d+/g) || [];
}

function toCategory(value) {
  const v = String(value || '').toLowerCase().trim();
  if (v.includes('done')) return 'done';
  return CATEGORIES.some((c) => c.key === v) ? v : null;
}

/** Step "Checking quotes": turns untrusted AI output into verified items. */
export function checkQuotes(request, aiItems) {
  const items = [];
  for (const raw of Array.isArray(aiItems) ? aiItems.slice(0, 40) : []) {
    const category = raw && toCategory(raw.category);
    if (!category) continue;
    const item = {
      id: `i${items.length + 1}`,
      category,
      topic: clip(raw.topic, 80) || CATEGORIES.find((c) => c.key === category).label,
      detail: clip(raw.detail, 300),
      status: ['confirmed', 'unclear', 'missing'].includes(String(raw.status).toLowerCase())
        ? String(raw.status).toLowerCase() : 'unclear',
      quote: typeof raw.quote === 'string' ? raw.quote.trim().slice(0, 500) : '',
      question: clip(raw.question, 200),
      note: '',
      edited: false,
    };
    const found = item.status !== 'missing' && findQuote(request, item.quote);
    if (item.status === 'missing') {
      item.detail = '';
      item.quote = '';
    } else if (!found) {
      item.status = 'missing';
      item.detail = '';
      item.quote = '';
      item.note = 'The AI gave no matching quote, so its detail was removed.';
    } else {
      // Store the client's exact characters, not the model's copy.
      item.quote = request.slice(found.start, found.end);
      const known = new Set(numbersIn(item.quote));
      if (numbersIn(item.detail).some((n) => !known.has(n))) {
        item.detail = item.quote;
        item.status = 'unclear';
        item.note = 'The summary had a number that is not in the quote, so the quote is shown instead.';
      }
      if (!item.detail) {
        item.detail = item.quote;
        item.status = 'unclear';
      }
    }
    items.push(item);
  }
  return items;
}

/* ---------- Vague phrases ---------- */

// Style and timing words worth an item of their own if the AI skipped them.
const OWN_ITEM = new Set(['fresh', 'fun', 'modern', 'simple', 'quickly', 'asap', 'as soon as possible',
  'soon', 'nice', 'clean', 'sleek', 'cool']);
const TIMING = new Set(['quickly', 'asap', 'as soon as possible', 'soon']);
const lower = (w) => w.toLowerCase().replace(/\s+/g, ' ');

function sentenceBounds(text, index) {
  let start = index;
  while (start > 0 && !/[.!?;\n]/.test(text[start - 1])) start--;
  let end = index;
  while (end < text.length && !/[.!?;\n]/.test(text[end])) end++;
  while (/\s/.test(text[start] || '')) start++;
  return { start, end };
}

// "fresh and fun" is one phrase, not two.
function vaguePhrases(request) {
  const phrases = [];
  for (const hit of findVague(request)) {
    const last = phrases.at(-1);
    if (last && /^\s*(?:,|and|&|,\s*and)?\s*$/i.test(request.slice(last.end, hit.start))) {
      last.end = hit.end;
      last.words.push(lower(hit.word));
    } else phrases.push({ start: hit.start, end: hit.end, words: [lower(hit.word)] });
  }
  return phrases;
}

// The exact part of the request to ask about, e.g. "feel fresh and fun".
function phraseText(request, phrase) {
  const { start, end } = sentenceBounds(request, phrase.start);
  const clause = request.slice(start, end).trim().replace(
    /^(?:(?:and|but|also)\s+)?(?:it|this|that|everything|the (?:design|site|website|app|poster))\s+(?:should|must|needs to|has to|will)\s+/i, '');
  return clause.split(/\s+/).length <= 6 ? clause : request.slice(phrase.start, phrase.end);
}

export const vagueQuestion = (text, words) => (words.every((w) => TIMING.has(w))
  ? `What exact date do you mean by “${text}”?`
  : `What do you mean by “${text}”? An example would help.`);

/* ---------- Vague adjective on a requested deliverable ---------- */

// "We want a simple booking app": the booking app is settled, only "simple"
// is not. Deliberately narrow, so hedged or vague requests stay as they were.
const ADJ = '(?:simple|basic|modern|nice|clean|sleek|fresh|cool|professional|beautiful|attractive|fun|easy|user[- ]friendly|intuitive|seamless|robust|good|great|premium|fast|flexible|cheap|affordable)';
const STOP = '(?:for|with|that|to|and|or|of|in|on|as|like|but|so|which|where|from|by|before|a|an|the)';
const NOUN = '(?:web\\s?apps?|web\\s?sites?|apps?|applications?|sites?|landing page|online (?:store|shop)|portal|dashboard|platform|system|tool|logo|poster|flyer|brochure|banner|video|newsletter|invite|presentation|chatbot|game)';
const REQUEST_RE = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:want|wants|need|needs|would like|['’]d like|looking for|require|requires|build|create|make|design|develop|deliverables?:)\\s+`
  + `(?:(?:us|me)\\s+)?(?:(?:a|an|one|our)\\s+)?(?:new\\s+)?`
  + `(?<adj>${ADJ}(?:(?:\\s*,\\s*(?:and\\s+)?|\\s+(?:and\\s+|&\\s+)?)${ADJ})*)\\s+`
  + `(?<noun>(?:(?!${STOP}(?![\\p{L}\\p{N}-]))[\\p{L}\\p{N}][\\p{L}\\p{N}'’-]*\\s+){0,3}${NOUN})`
  + `(?=\\s*(?:[.,;:!\\n)]|$)|\\s+(?!or(?![\\p{L}]))${STOP}(?![\\p{L}]))`, 'diu');

function requestedDeliverables(request) {
  const found = [];
  const all = new RegExp(REQUEST_RE.source, `${REQUEST_RE.flags}g`);
  for (const match of request.matchAll(all)) {
    const { start, end } = sentenceBounds(request, match.index);
    const before = request.slice(start, match.indices.groups.noun[1]);
    if (request[end] === '?' || /\b(?:not|never|maybe|if|might|perhaps|possibly|probably)\b|n['’]t\b/i.test(before)) continue;
    const [adjStart, adjEnd] = match.indices.groups.adj;
    found.push({ start: match.index, adjStart, adjEnd, end: match.indices.groups.noun[1],
      adj: match.groups.adj, noun: match.groups.noun });
  }
  return found;
}

function settleDeliverables(request, items, requested, nextId) {
  let result = items;
  for (const req of requested) {
    const words = findVague(req.adj).map((v) => lower(v.word));
    const overlaps = (item, from, to) => {
      const range = item.quote && findQuote(request, item.quote);
      return !!range && range.start < to && range.end > from;
    };
    // The AI's own version of this deliverable, or of the bare adjective.
    const same = result.find((i) => i.category === 'deliverables' && overlaps(i, req.adjStart, req.end));
    const repeats = result.filter((i) => {
      const range = i !== same && i.quote && findQuote(request, i.quote);
      return range && range.start >= req.start && range.end <= req.end && findVague(i.quote).length > 0;
    });
    const deliverable = { id: same?.id ?? nextId(), category: 'deliverables',
      topic: same && !findVague(same.topic).length ? same.topic : 'Main deliverable',
      detail: req.noun, quote: req.noun, status: 'confirmed', question: '', note: '', edited: false };
    result = result.filter((i) => !repeats.includes(i) && i !== same);
    result.push(deliverable, { id: nextId(), category: 'constraints', topic: 'Look and feel',
      detail: req.adj, quote: req.adj, status: 'unclear', vague: words,
      question: vagueQuestion(req.adj, words), note: 'Flagged for vague wording.', edited: false });
  }
  return result;
}

// Any item with vague wording is Unclear, and each phrase appears only once.
function settleVague(request, items, nextId, requested = []) {
  // Adjectives already given their own item are not held against other items.
  const handled = (ph) => requested.some((r) => ph.start < r.adjEnd && ph.end > r.adjStart);
  const phrases = vaguePhrases(request).filter((ph) => !handled(ph));
  const elsewhere = new Set(phrases.flatMap((ph) => ph.words));
  const settled = new Set(requested.flatMap((r) => findVague(r.adj).map((v) => lower(v.word)))
    .filter((word) => !elsewhere.has(word)));
  const taken = new Map();
  const result = [];
  for (const item of items) {
    if (item.status === 'missing' || (item.quote && requested.some((r) => item.quote === r.adj || (item.category === 'deliverables' && item.quote === r.noun)))) {
      result.push(item);
      continue;
    }
    const words = [...new Set(findVague(`${item.quote}\n${item.detail}\n${item.topic}`).map((v) => lower(v.word)))]
      .filter((word) => !settled.has(word));
    if (!words.length) { result.push(item); continue; }
    const range = findQuote(request, item.quote);
    const own = phrases.filter((ph) => range && ph.start < range.end && ph.end > range.start);
    const first = own.map((ph) => taken.get(ph)).find(Boolean);
    if (first) {
      first.vague = [...new Set([...first.vague, ...words])];
      continue;
    }
    item.status = 'unclear';
    item.vague = words;
    item.question = vagueQuestion(own.length ? phraseText(request, own[0]) : words.join(', '), words);
    own.forEach((ph) => taken.set(ph, item));
    result.push(item);
  }
  for (const ph of phrases) {
    if (taken.has(ph) || !ph.words.some((w) => OWN_ITEM.has(w))) continue;
    const quote = phraseText(request, ph);
    const timing = ph.words.every((w) => TIMING.has(w));
    result.push({ id: nextId(), category: timing ? 'dates' : 'constraints', topic: timing ? 'Timing' : 'Look and feel',
      detail: quote, quote, status: 'unclear', vague: ph.words, question: vagueQuestion(quote, ph.words),
      note: 'Flagged for vague wording.', edited: false });
  }
  return result;
}

/* ---------- Who provides the content ---------- */

const PARTS = { text: /\b(?:text|copy|wording|content)\b/i, images: /\b(?:images?|photos?|photographs?|pictures|content)\b/i, logo: /\blogos?\b/i };
const PROVIDES = /\b(?:we|i|you|our \w+|your \w+|the client)(?:\s+(?:will|can|shall|are going to)|['’]ll)\s+(?:also\s+)?(?:write|provide|send|supply|share|prepare|handle|take)\b/i;

function providedContent(request) {
  const found = {};
  for (const sentence of request.match(/[^.!?;\n]+[.!?]?/g) || []) {
    const match = PROVIDES.exec(sentence);
    if (!match || sentence.endsWith('?') || /\b(?:not|maybe|if)\b|n['’]t\b/i.test(sentence)) continue;
    const rest = sentence.slice(match.index);
    for (const [part, re] of Object.entries(PARTS)) {
      if (re.test(rest)) found[part] ||= sentence.replace(/[.!?]$/, '').trim();
    }
  }
  return found;
}

// If the client said who supplies something, only ask about the rest.
function settleContent(request, items, nextId) {
  const provided = providedContent(request);
  if (!Object.keys(provided).length) return items;
  const wanted = Object.keys(PARTS).filter((part) => !provided[part]);
  const asksWho = (i) => ['content', 'responsibilities'].includes(i.category) && i.status !== 'confirmed'
    && !i.quote && /\b(?:text|copy|content|images?|photos?|logos?)\b/i.test(`${i.topic} ${i.question}`);
  const result = items.filter((i) => !asksWho(i));
  for (const quote of new Set(Object.values(provided))) {
    const range = findQuote(request, quote);
    const covered = result.some((i) => {
      const own = i.quote && findQuote(request, i.quote);
      return own && own.start < range.end && own.end > range.start;
    });
    if (!covered) {
      result.push({ id: nextId(), category: 'content', topic: 'Content supplied', detail: quote, quote,
        status: 'confirmed', question: '', note: '', edited: false });
    }
  }
  if (wanted.length) {
    const names = wanted.join(' and ');
    result.push({ id: nextId(), category: 'content', topic: `Who provides ${names}`, detail: '', quote: '',
      status: 'missing', gapKey: 'content', question: `Who provides the ${names}, and when?`, note: '', edited: false });
  }
  return result;
}

const WEB_OR_APP = /\b(?:web\s?sites?|web\s?pages?|web\s?apps?|(?<!on[\s-])site|apps?|applications?|landing page|portal|online (?:store|shop)|e-?commerce|dashboard)\b/i;

// Pages and screens only matter when the thing being built is a site or an app.
function isWebOrApp(request, items) {
  const made = items.filter((i) => i.category === 'deliverables' && i.quote)
    .map((i) => `${i.topic} ${i.detail} ${i.quote}`).join(' ');
  return WEB_OR_APP.test(made || request);
}

/** Step "Finding gaps": flags vague wording and adds missing decisions. */
export function findGaps(request, checkedItems) {
  let n = checkedItems.length;
  const nextId = () => `i${++n}`;
  const web = isWebOrApp(request, checkedItems);
  let items = checkedItems.map((i) => ({ ...i }))
    .filter((i) => web || i.quote || !/\bpages?\b|\bscreens?\b/i.test(`${i.topic} ${i.question}`));
  items = settleContent(request, items, nextId);
  const requested = requestedDeliverables(request);
  items = settleDeliverables(request, items, requested, nextId);
  items = settleVague(request, items, nextId, requested);
  const provided = Object.keys(providedContent(request)).length > 0;

  for (const d of DECISIONS) {
    if ((d.key === 'pages' && !web) || (d.key === 'content' && provided)) continue;
    const related = items.filter((i) => covers(d, i));
    if (related.length) {
      // Prefer the unsettled item so its question gets this priority.
      const main = related.find((i) => i.status !== 'confirmed') || related[0];
      main.gapKey ||= d.key;
      continue;
    }
    const match = d.detect && d.detect.exec(request);
    const base = { id: nextId(), category: d.category, topic: d.topic, gapKey: d.key,
      question: d.question, edited: false };
    if (match) {
      const quote = sentenceAround(request, match.index);
      items.push({ ...base, detail: quote, quote, status: 'unclear',
        note: 'Found by a keyword check, not by the AI. Please review.' });
    } else {
      items.push({ ...base, detail: '', quote: '', status: 'missing', note: '' });
    }
  }
  const order = CATEGORIES.map((c) => c.key);
  return items.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
}

/** Applies a user's edit. An empty detail can never be Confirmed. */
export function editItem(item, changes) {
  const next = { ...item, ...changes, edited: true };
  if (!next.detail.trim() && next.status !== 'missing') next.status = 'missing';
  return next;
}

/* ---------- Questions, checklist, brief ---------- */

/** The question an open item puts to the client. */
export function questionText(item) {
  const d = DECISIONS.find((entry) => entry.key === item.gapKey);
  return item.question || d?.question || (item.status === 'unclear'
    ? `Can you clarify “${item.topic}”? You wrote: “${item.quote || item.detail}”.`
    : `Can you tell us about “${item.topic}”?`);
}

export function buildQuestions(items, request, answered = []) {
  const candidates = [];
  const decision = (key) => DECISIONS.find((d) => d.key === key);
  items.forEach((item, index) => {
    if (item.status === 'confirmed') return;
    const d = decision(item.gapKey);
    let priority = d ? d.priority : item.status === 'unclear' ? 7.5 : 9;
    // Vague wording comes straight after the deliverable and budget.
    if (item.status === 'unclear' && item.vague?.length) priority = Math.min(priority, 2.5);
    candidates.push({ text: questionText(item), priority, index });
  });
  const asked = items.filter((i) => i.status === 'unclear').flatMap((i) => i.vague || []);
  const settled = items.filter((i) => i.status === 'confirmed').flatMap((i) => i.vague || []);
  const seen = new Set([...asked, ...settled]);
  findVague(request).forEach((v, index) => {
    const word = v.word.toLowerCase();
    if (seen.has(word)) return;
    seen.add(word);
    candidates.push({ priority: 10, index,
      text: `What do you mean by “${v.word}”? An example would help.` });
  });
  candidates.sort((a, b) => a.priority - b.priority || a.index - b.index);
  return [...new Set(candidates.map((c) => c.text))].filter((q) => !answered.includes(q)).slice(0, MAX_QUESTIONS);
}

export function itemLine(item) {
  const detail = item.detail.trim();
  if (item.status === 'confirmed' && detail) return detail;
  if (item.status === 'unclear' && detail) return `${TBC}: ${item.topic} (noted: ${detail})`;
  return `${TBC}: ${item.topic}`;
}

export const isSettled = (item) => item.status === 'confirmed' && !!item.detail.trim();
export const openPoints = (items) => items.filter((i) => !isSettled(i)).map(itemLine);

/** Checklist entries follow the items; ticks and rewording live in `checks`. */
export function buildChecklist(items, checks = {}, extra = []) {
  const wanted = ['deliverables', 'features', 'content', 'done'];
  const derived = items.filter((i) => wanted.includes(i.category) && isSettled(i)).map((i) => ({
    id: i.id, text: checks[i.id]?.text ?? itemLine(i), done: !!checks[i.id]?.done, custom: false,
  })).filter((e) => !checks[e.id]?.removed);
  return [...derived, ...extra.map((e) => ({ ...e, custom: true }))];
}

export function buildBrief(items, answers = []) {
  const lines = ['PROJECT BRIEF', ''];
  for (const category of CATEGORIES) {
    lines.push(category.label.toUpperCase());
    const own = items.filter((i) => i.category === category.key && isSettled(i));
    if (!own.length) lines.push('- None confirmed yet');
    for (const item of own) lines.push(`- ${itemLine(item)}`);
    lines.push('');
  }
  if (answers.length) {
    lines.push('CLIENT ANSWERS', ...answers.map((a) => `- ${a.question} ${a.answer}`), '');
  }
  const open = openPoints(items);
  lines.push('OPEN POINTS', ...(open.length ? open.map((line) => `- ${line}`) : ['- None']));
  return lines.join('\n').trim();
}

export function formatQuestions(questions) {
  return questions.map((q) => q.trim()).filter(Boolean).map((q, i) => `${i + 1}. ${q}`).join('\n');
}

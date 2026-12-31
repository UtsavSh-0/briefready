import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp, proxyHops } from '../lib/app.js';
import { extract, requestBody } from '../lib/groq.js';

const env = { GROQ_API_KEY: 'k', GROQ_MODEL: 'openai/gpt-oss-20b', GROQ_FALLBACK_MODEL: 'openai/gpt-oss-120b' };
const item = { category: 'features', topic: 'Gallery', status: 'confirmed', detail: 'Photo gallery', quote: 'photo gallery', question: '' };
const reply = (status, body) => new Response(JSON.stringify(body), { status });
const answer = (content, finish = 'stop') => reply(200, { choices: [{ finish_reason: finish, message: { content } }] });
const good = () => answer(JSON.stringify({ items: [item] }));
// The interval stands in for the open socket a real request would hold.
const hang = (url, { signal }) => new Promise((_, reject) => {
  const socket = setInterval(() => {}, 1000);
  signal.addEventListener('abort', () => { clearInterval(socket); reject(new Error('aborted')); });
});

function fake(...answers) {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    const next = answers[Math.min(calls.length - 1, answers.length - 1)];
    return next(url, options);
  };
  return { calls, fetchImpl };
}
const opts = (f, more) => ({ apiKey: 'k', model: 'openai/gpt-oss-20b', fallbackModel: 'openai/gpt-oss-120b', fetchImpl: f.fetchImpl, backoffMs: 1, ...more });

test('one successful click makes one AI call, key in a header', async () => {
  const f = fake(good);
  await extract('photo gallery', opts(f));
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].url, 'https://api.groq.com/openai/v1/chat/completions');
  assert.equal(f.calls[0].options.headers.authorization, 'Bearer k');
});

test('gpt-oss gets a strict schema and low reasoning', () => {
  const body = requestBody('openai/gpt-oss-20b', 'x');
  assert.equal(body.response_format.json_schema.strict, true);
  assert.equal(body.reasoning_effort, 'low');
  assert.equal(body.temperature, 0);
  const check = (s) => {
    if (s.type === 'object') {
      assert.equal(s.additionalProperties, false);
      assert.deepEqual([...s.required].sort(), Object.keys(s.properties).sort());
      Object.values(s.properties).forEach(check);
    }
    if (s.items) check(s.items);
  };
  check(body.response_format.json_schema.schema);
});

test('other models fall back to plain JSON mode', () => {
  const body = requestBody('llama-3.3-70b-versatile', 'x');
  assert.deepEqual(body.response_format, { type: 'json_object' });
  assert.equal(body.reasoning_effort, undefined);
  assert.match(body.messages[0].content, /JSON only/);
});

const limited = (seconds) => () => new Response('{}', { status: 429, headers: { 'retry-after': String(seconds) } });

test('a rate limit moves straight to the second model', async () => {
  const f = fake(limited(30), good);
  assert.equal((await extract('x', opts(f))).model, 'openai/gpt-oss-120b');
});

test('a long wait on both models stops and says how long', async () => {
  const f = fake(limited(30));
  await assert.rejects(extract('x', opts(f)), /in 30 seconds/);
  assert.equal(f.calls.length, 2);
});

test('a request over the token limit is not retried', async () => {
  const f = fake(() => reply(413, {}));
  await assert.rejects(extract('x', opts(f)), /too large/);
  assert.equal(f.calls.length, 1);
});

test('cut-off and schema-failed answers are retried', async () => {
  const f = fake(() => answer('{"items":', 'length'), () => reply(400, { error: { code: 'json_validate_failed' } }), good);
  await extract('x', opts(f));
  assert.equal(f.calls.length, 3);
});

test('retries twice at most, on the fallback model', async () => {
  const f = fake(() => reply(503, {}));
  await assert.rejects(extract('x', opts(f)), /having trouble/);
  assert.equal(f.calls.length, 3);
  assert.match(f.calls[0].options.body, /gpt-oss-20b/);
  assert.match(f.calls[2].options.body, /gpt-oss-120b/);
});

test('unreadable answers are retried and can recover', async () => {
  const f = fake(() => answer('{oops'), good);
  const out = await extract('x', opts(f));
  assert.equal(out.model, 'openai/gpt-oss-120b');
});

test('a bad key is not retried', async () => {
  const f = fake(() => reply(400, { error: { message: 'API key not valid' } }));
  await assert.rejects(extract('x', opts(f)), /refused/);
  assert.equal(f.calls.length, 1);
});

test('an unknown primary model falls back', async () => {
  const f = fake(() => reply(404, {}), good);
  assert.equal((await extract('x', opts(f))).model, 'openai/gpt-oss-120b');
});

test('the overall time limit stops retries', async () => {
  const f = fake(hang);
  await assert.rejects(extract('x', opts(f, { totalMs: 60, attemptMs: 40 })), /No answer within/);
  assert.ok(f.calls.length <= 3);
});

async function serve(t, f, extra = {}) {
  const server = createApp({ env, ai: { fetchImpl: f.fetchImpl, backoffMs: 1 }, ...extra }).listen(0);
  t.after(() => { server.closeAllConnections(); server.close(); });
  const url = `http://127.0.0.1:${server.address().port}/api/analyze`;
  return (body) => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body });
}

test('streams the five real steps in order, then the result', async (t) => {
  const post = await serve(t, fake(good));
  const res = await post(JSON.stringify({ text: 'We need a photo gallery.' }));
  assert.match(res.headers.get('content-type'), /text\/event-stream/);
  const body = await res.text();
  const done = [...body.matchAll(/"step":"(\w+)","state":"done"/g)].map((m) => m[1]);
  assert.deepEqual(done, ['reading', 'extracting', 'checking', 'gaps', 'building']);
  assert.match(body, /event: result/);
});

test('failures arrive as an error event with a plain message', async (t) => {
  t.mock.method(console, 'error', () => {});
  const post = await serve(t, fake(() => reply(500, {})));
  const body = await (await post(JSON.stringify({ text: 'hello' }))).text();
  assert.match(body, /Retry 2 of 2/);
  assert.match(body, /event: error\ndata: .*"retryable":true/);
});

test('empty, oversized and malformed input is rejected without an AI call', async (t) => {
  const f = fake(good);
  const post = await serve(t, f);
  for (const body of [JSON.stringify({ text: ' ' }), JSON.stringify({ text: 'a'.repeat(5001) }), '{bad']) {
    assert.equal((await post(body)).status, 400);
  }
  assert.equal(f.calls.length, 0);
});

test('requests are rate limited', async (t) => {
  const post = await serve(t, fake(good), { limit: { max: 1 } });
  await (await post(JSON.stringify({ text: 'a' }))).text();
  assert.equal((await post(JSON.stringify({ text: 'a' }))).status, 429);
});

test('a daily total applies to everyone, and blank requests do not use it up', async (t) => {
  const post = await serve(t, fake(good), { limit: { max: 100, daily: 1 } });
  assert.equal((await post(JSON.stringify({ text: '   ' }))).status, 400);
  const first = await post(JSON.stringify({ text: 'We need a website.' }));
  assert.equal(first.status, 200);
  await first.text();
  const second = await post(JSON.stringify({ text: 'We need a website.' }));
  assert.equal(second.status, 429);
  assert.match((await second.json()).message, /daily limit/);
});

test('a proxy is trusted only when given as a count', () => {
  assert.deepEqual(['1', '2', '0', '', undefined, 'true', 'false', '-1', '1.5'].map(proxyHops), [1, 2, 0, 0, 0, 0, 0, 0, 0]);
});

test('vercel.json sends the same security headers the server does', async (t) => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
  const server = createApp({ env }).listen(0);
  t.after(() => { server.closeAllConnections(); server.close(); });
  const res = await fetch(`http://127.0.0.1:${server.address().port}/health`);
  for (const { key, value } of config.headers[0].headers) assert.equal(res.headers.get(key), value, key);
});

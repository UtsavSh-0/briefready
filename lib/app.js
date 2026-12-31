import express from 'express';
import { fileURLToPath } from 'node:url';
import { extract, AIError } from './groq.js';
import { MAX_REQUEST, checkQuotes, findGaps, buildQuestions } from '../public/shared/core.js';

const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));

// In-memory limits so a public URL cannot drain the API quota: per address per
// minute, and a daily total for everyone. Both reset if the server restarts.
const DAY_MS = 86_400_000;
const positive = (value, fallback) => (/^[1-9]\d{0,6}$/.test(value || '') ? Number(value) : fallback);

function rateLimit({ max = 10, windowMs = 60_000, daily = 200, now = Date.now } = {}) {
  const hits = new Map();
  let total = 0;
  let dayStart = now();
  const perAddress = (req, res, next) => {
    const at = now();
    const recent = (hits.get(req.ip) || []).filter((t) => at - t < windowMs);
    if (recent.length >= max) {
      return res.status(429).json({ message: 'Too many requests. Wait a minute, then try again.' });
    }
    recent.push(at);
    hits.set(req.ip, recent);
    // Drop only expired entries, so flooding cannot reset anyone's count.
    if (hits.size > 5000) for (const [ip, times] of hits) if (at - times.at(-1) >= windowMs) hits.delete(ip);
    next();
  };
  // Counted only when a request is about to reach the AI.
  const spendDaily = () => {
    if (now() - dayStart >= DAY_MS) { total = 0; dayStart = now(); }
    if (total >= daily) return false;
    total++;
    return true;
  };
  return { perAddress, spendDaily };
}

/** Trust a proxy only when given a plain count of them. Anything else means none. */
export const proxyHops = (value) => (/^[1-9]$/.test(value || '') ? Number(value) : 0);

export function createApp({ env = process.env, ai = {}, limit } = {}) {
  const app = express();
  app.disable('x-powered-by');
  // Vercel always has its own proxy in front, and it overwrites X-Forwarded-For.
  const hops = proxyHops(env.TRUST_PROXY) || (env.VERCEL ? 1 : 0);
  if (hops) app.set('trust proxy', hops);
  else if (env.TRUST_PROXY && env.TRUST_PROXY !== '0') console.warn('TRUST_PROXY ignored: use the number of proxies, such as 1.');
  const limits = rateLimit({ daily: positive(env.RATE_LIMIT_PER_DAY, 200), ...limit });

  app.use((req, res, next) => {
    res.set({
      'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    });
    next();
  });
  app.use(express.static(PUBLIC_DIR));
  app.get('/health', (req, res) => res.json({ ok: true }));

  app.post('/api/analyze', limits.perAddress, express.json({ limit: '64kb' }), async (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text : '';
    if (!text.trim()) return res.status(400).json({ message: 'Paste a client request first.' });
    if (text.length > MAX_REQUEST) {
      return res.status(400).json({ message: `The request is over ${MAX_REQUEST} characters. Shorten it and try again.` });
    }

    if (!limits.spendDaily()) {
      return res.status(429).json({ message: 'This site has reached its daily limit. Try again tomorrow.' });
    }

    res.set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders();
    const gone = new AbortController();
    res.on('close', () => gone.abort());
    const send = (event, data) => {
      if (!res.writableEnded && !gone.signal.aborted) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };
    const stage = (step, state, note = '') => send('stage', { step, state, note });

    try {
      stage('reading', 'active');
      stage('reading', 'done', `${text.length} characters`);

      stage('extracting', 'active');
      const { items: raw, model } = await extract(text, {
        apiKey: env.GROQ_API_KEY,
        model: env.GROQ_MODEL,
        fallbackModel: env.GROQ_FALLBACK_MODEL,
        signal: gone.signal,
        onRetry: ({ retry, reason }) => stage('extracting', 'active', `${reason} Retry ${retry} of 2…`),
        ...ai,
      });
      stage('extracting', 'done', `${raw.length} items`);

      stage('checking', 'active');
      const checked = checkQuotes(text, raw);
      const rejected = checked.filter((i) => i.note.startsWith('The AI gave no matching quote')).length;
      stage('checking', 'done', `${checked.filter((i) => i.quote).length} quotes verified, ${rejected} rejected`);

      stage('gaps', 'active');
      const items = findGaps(text, checked);
      stage('gaps', 'done', `${items.filter((i) => i.status !== 'confirmed').length} open points`);

      stage('building', 'active');
      const report = { items, model };
      const questions = buildQuestions(items, text);
      stage('building', 'done', `${questions.length} questions`);
      send('result', report);
    } catch (error) {
      if (!gone.signal.aborted) {
        const known = error instanceof AIError;
        // Never log the client's text.
        console.error('analyze failed:', known ? `${error.message} ${error.detail}` : error.stack);
        send('error', {
          message: known ? error.message : 'Something went wrong on the server.',
          retryable: known ? error.userRetry : true,
        });
      }
    }
    res.end();
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    res.status(error.status || 500).json({ message: 'The server could not read that request.' });
  });
  return app;
}

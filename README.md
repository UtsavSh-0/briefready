# BriefReady

Paste one client request and get an editable project brief: items marked
Confirmed, Unclear or Missing, exact quotes highlighted in the original,
a checklist, and up to 7 questions to send back.

Node.js + Express, plain HTML/CSS/JS, no build step, no database, no login.

## Run it locally

Needs Node 22.9 or newer and a Groq API key from https://console.groq.com/keys.

```bash
npm install
cp .env.example .env    # then put your key in .env
npm start               # http://localhost:3000
npm test
```

## Settings

| Variable | Required | Purpose |
|---|---|---|
| `GROQ_API_KEY` | yes | Used by the server only; never sent to the browser |
| `GROQ_MODEL` | yes | First attempt |
| `GROQ_FALLBACK_MODEL` | recommended | Retries, and if the main model is not found |
| `PORT` | no | Default 3000; most hosts set it for you |
| `TRUST_PROXY` | no | Number of reverse proxies in front (usually `1`) |

## Groq limits

Defaults are `openai/gpt-oss-20b` (fast) with `openai/gpt-oss-120b` for
retries. Groq limits each model separately, so a rate-limited request moves to
the second model. Per-minute token limits can be small: check yours at
https://console.groq.com/settings/limits.

## Deploy

Any host that runs a long-lived Node process works. It must allow streaming
responses for at least 50 seconds.

### Render

1. Push this folder to a GitHub repository (`.env` is already ignored).
2. In Render: **New > Web Service**, then choose the repository.
3. Runtime **Node**, build command `npm ci`, start command `npm start`.
4. Add environment variables: `GROQ_API_KEY`, `GROQ_MODEL`,
   `GROQ_FALLBACK_MODEL`, `TRUST_PROXY=1`, `NODE_VERSION=22`.
5. Set the health check path to `/health` and deploy.

### Your own server

```bash
npm ci --omit=dev
npm start          # keep it running with systemd or pm2
```

Put HTTPS in front (Caddy, or Nginx with `proxy_buffering off;` and
`proxy_read_timeout 60s;`) and set `TRUST_PROXY=1`.

### Check after deploying

Open `/health`, then run one example. All five steps should tick and a report
should appear.

## How it works

1. The browser posts the text to `POST /api/analyze`.
2. The server streams each step as a server-sent event while it happens.
   Only the AI step takes noticeable time; the other steps are instant code,
   and no delays are added.
3. One Groq extraction per click: at most 2 retries, 45 seconds in total.
4. Code (`public/shared/core.js`) checks every quote, flags vague words, adds
   missing decisions and builds the questions and brief. Edits rebuild them in
   the browser with no further AI calls.

## Rules for statuses

- A quote must appear word for word in the request. Only spacing and
  curly/straight punctuation may differ. If it doesn't, the item becomes
  Missing and the AI's detail is thrown away.
- A detail containing a number that isn't in its quote is replaced by the
  quote and marked Unclear.
- Any vague wording in an item's quote or text makes it Unclear, one item per phrase.
- Only confirmed items appear in the brief's sections and the checklist. The rest
  are listed under Open points.
- Pages or screens are asked about only for websites and apps.
- An empty item is never Confirmed.
- You can confirm an item yourself after talking to the client. It is labelled
  as added or edited by you.

## Limits

- The quote check proves the quoted words exist. It can't prove the AI's
  summary means the same thing, so read each detail against its quote.
- Vague-word and gap detection use English word lists. They can miss things or
  flag words that are fine.
- History is in this browser's `localStorage` (latest 50 reports; the three
  newest also appear on the home screen). Clearing
  site data removes it.
- The request text is sent to Groq's API. The server does not store or
  log it. Check Groq's data terms for your plan.
- The built-in rate limit (10 requests per minute per IP) is per server
  process. A public site spends your API quota, so set a budget cap too.

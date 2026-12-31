# BriefReady

**Turn one messy client request into a clear, editable project brief.**

Paste what the client sent. BriefReady shows what is settled, what is not, and
what to ask next. Every Confirmed or Unclear item from the AI is backed by an
exact quote that code checks against the original text.

![BriefReady home screen](images/home.png)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [How it works](#how-it-works)
- [Status rules](#status-rules)
- [Sharing with a client](#sharing-with-a-client)
- [API](#api)
- [Project structure](#project-structure)
- [Testing](#testing)
- [Deployment](#deployment)
- [Privacy and security](#privacy-and-security)
- [Limitations](#limitations)
- [Troubleshooting](#troubleshooting)

## Features

- **One paste, one click.** Up to 5,000 characters, with three example requests.
- **Live progress.** Reading, AI extracting, checking quotes, finding gaps and
  building the brief, streamed as each step happens.
- **Quote-backed review.** Quoted phrases are highlighted in the original and
  vague words are underlined.
- **Seven categories.** Deliverables, features, constraints, dates,
  responsibilities, content and definition of done.
- **Clear statuses.** Confirmed, Unclear or Missing, shown with colour and text.
- **Gap finding.** Flags decisions such as budget, deadline, approver and pages.
- **Client questions.** Up to 7, most important first, ready to copy.
- **Checklist and brief.** Built from confirmed items only, with everything else
  under Open points.
- **Client sharing without a database.** The client edits in their browser and
  you accept or reject each change.
- **Local history.** Reopen, delete or clear past briefs.
- **Responsive.** Works on desktop and phones and respects reduced motion.

## Screenshots

### Review

The original request sits beside the extracted items.

![Review with highlighted request and deliverables](images/review.png)

Each item shows its status, an editable detail and the quote behind it.

![Features and constraints with verified quotes](images/quotes.png)

### Questions for the client

![Prioritised client questions](images/questions.png)

### Checklist and open points

![Checklist and open points](images/checklist.png)

### Project brief

![Editable project brief with copy button](images/brief.png)

### Share with client

![Share with client link and warning](images/share.png)

### Review the client's changes

![Accept or reject changes from the client](images/client-changes.png)

### History

<img src="images/history.png" alt="History panel with open and delete buttons" width="360">

## Tech stack

| Layer | Choice |
|---|---|
| Server | Node.js 20.12+, Express 5 |
| Frontend | Plain HTML, CSS and JavaScript (ES modules), no build step |
| AI | Groq chat completions API, called from the server only |
| Streaming | Server-sent events |
| Storage | Browser `localStorage`; no database, no login |
| Tests | Node's built-in test runner |

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 20.12 or newer
- A [Groq API key](https://console.groq.com/keys)

### Install and run

```bash
npm install
cp .env.example .env    # Windows Command Prompt: copy .env.example .env
```

Add your key to `.env`, then start the app:

```bash
npm start
```

Open <http://localhost:3000>.

## Configuration

| Variable | Required | Purpose |
|---|---|---|
| `GROQ_API_KEY` | Yes | Used by the server only; never sent to the browser |
| `GROQ_MODEL` | Yes | Model for the first attempt |
| `GROQ_FALLBACK_MODEL` | Recommended | Used for retries, rate limits and a missing main model |
| `PORT` | No | Defaults to 3000; most hosts set it for you |
| `RATE_LIMIT_PER_DAY` | No | Requests the whole site accepts in 24 hours; default 200 |
| `TRUST_PROXY` | No | Number of reverse proxies in front, such as `1`. Leave unset if there is none |

`.env.example` uses `openai/gpt-oss-20b` as the main model and
`openai/gpt-oss-120b` as the fallback. Model names and token limits change, so
check [Groq's models](https://console.groq.com/docs/models) and
[your limits](https://console.groq.com/settings/limits).

## How it works

```text
Client request
      |
      v
POST /api/analyze ---> Groq extraction (one per click)
      |
      v
Code checks every quote
      |
      v
Code flags vague words and finds missing decisions
      |
      v
Review, questions, checklist and brief
```

- Each click makes one extraction, with at most 2 retries and a 45-second total
  limit. No artificial delays are added.
- Your typed text stays in the box if a request fails, with a **Try again** button.
- Edits rebuild the questions, checklist and brief in the browser, with no
  further AI calls.

## Status rules

| Status | Meaning |
|---|---|
| Confirmed | Clearly stated, or confirmed by you |
| Unclear | Stated, but vague or undecided |
| Missing | Needed, but not stated |

These rules are enforced in code (`public/shared/core.js`), not left to the AI:

- A quote must appear word for word in the request. Only spacing and
  curly or straight punctuation may differ. Otherwise the item becomes Missing
  and the AI's detail is discarded.
- A detail with a number that is not in its quote is replaced by the quote and
  marked Unclear.
- Vague wording makes an item Unclear, with one item per phrase.
- A vague adjective on a clearly requested deliverable is separated from it. In
  "We want a simple booking app", *booking app* is Confirmed and only *simple*
  is Unclear.
- An empty item is never Confirmed.
- Only Confirmed items appear in the brief's sections and the checklist.
- Pages or screens are asked about only for websites and apps.
- Items you add or edit are labelled as yours.

## Sharing with a client

1. Click **Share with client**. Send the link.
2. Send the **code** separately, by phone or in a different app.
3. The client enters the code, answers questions, edits or adds items and
   previews the brief.
4. The client clicks **Send back** and sends you the new link.
5. Open it and **Accept** or **Reject** each change.

The request, items and questions are compressed, encrypted with AES-256-GCM and
placed after `#`, which browsers do not send to the server. Each brief gets a
random 80-bit code that is never part of the link. A link cannot be read,
altered or made up without it. The client view makes no AI calls, and your
history changes only when you accept a change.

> **Warning:** anyone with both the link and the code can read and change the
> brief. Neither can be revoked or set to expire.

- The browser that created the brief remembers its code, so returned links open
  directly there. Elsewhere you are asked for it.
- Deleting a brief from history also deletes your copy of its code.
- Encryption needs `https`, or `localhost`.
- A `localhost` link opens only on your own computer. Deploy before sharing.
- Links are limited to 30,000 characters. Some chat apps cut long links.
- Links made by an earlier, unencrypted version no longer open.

## API

| Method | Path | Description |
|---|---|---|
| `GET` | `/health` | Returns `{"ok": true}` |
| `POST` | `/api/analyze` | Body `{"text": "..."}`; streams server-sent events |

Events from `/api/analyze`:

| Event | Data |
|---|---|
| `stage` | `step`, `state` and `note` for each progress step |
| `result` | `items` and the `model` used |
| `error` | `message` and `retryable` |

Invalid input returns `400`. Exceeding 10 requests per minute from one IP
address, or the site's daily total, returns `429`.

## Project structure

```text
.
├── server.js            Entry point: starts the server, or exports it for Vercel
├── vercel.json          Vercel settings and security headers
├── lib/
│   ├── app.js           Express app, streaming endpoint, rate limit
│   └── groq.js          Groq calls, retries and timeouts
├── public/
│   ├── index.html       Page markup
│   ├── styles.css       Styles
│   ├── app.js           Review, editing and history
│   ├── share-ui.js      Client view and change review
│   ├── history.js       Saved reports in the browser
│   ├── deck.js          Stacked card scrolling
│   ├── dom.js           Small DOM helpers and highlighting
│   ├── examples.js      Example requests
│   └── shared/
│       ├── core.js      Quote checking, gaps, questions, brief
│       └── share.js     Link encoding, validation and changes
├── test/                Automated tests
├── images/              Screenshots used in this README
└── .env.example         Settings template
```

## Testing

```bash
npm test
```

The tests cover quote checking, vague wording, gap finding, question order,
brief building, share links and the server endpoint. They use a stand-in for
Groq, so they need no API key.

## Deployment

Use Vercel, or any host that runs a long-lived Node process. Either way,
streaming responses must be allowed for at least 50 seconds.

### Vercel

1. Push the project to a GitHub repository. Confirm `.env` is not included.
2. In Vercel, choose **Add New > Project** and import the repository. If
   `package.json` is in a subfolder, set that folder as the **Root Directory**.
3. Keep the **Express** preset. No build command is needed.
4. Add the environment variables `GROQ_API_KEY`, `GROQ_MODEL` and
   `GROQ_FALLBACK_MODEL`. `PORT` and `TRUST_PROXY` are not needed.
5. Click **Deploy**, then open `/health` and run one example.

If you change an environment variable later, redeploy.

How it works on Vercel: `server.js` exports the app to run as a function, files
in `public/` are served by Vercel's CDN, and `vercel.json` sets the security
headers for them.

> **Note:** the request limits are kept in memory. On Vercel each running
> instance counts separately and forgets when it stops, so the daily total is
> not a firm cap. Set a spending limit in Groq as well.

### Render

1. Push the project to a GitHub repository. Confirm `.env` is not included.
2. In Render, choose **New > Web Service** and select the repository.
3. Set runtime to **Node**, build command to `npm ci` and start command to
   `npm start`.
4. Add `GROQ_API_KEY`, `GROQ_MODEL`, `GROQ_FALLBACK_MODEL`, `TRUST_PROXY=1` and
   `NODE_VERSION=22`.
5. Set the health check path to `/health` and deploy.

### Your own server

```bash
npm ci --omit=dev
npm start
```

Keep it running with systemd or pm2, and put HTTPS in front with Caddy or Nginx.
For Nginx, set `proxy_buffering off;`, `proxy_read_timeout 60s;` and
`TRUST_PROXY=1`.

After deploying, open `/health`, then run one example. All five steps should
complete and a report should appear.

## Privacy and security

- The API key stays on the server.
- Request text is sent to Groq. The server does not store or log it. Check
  Groq's data terms for your plan.
- History stays in your browser and holds the latest 50 reports. Clearing site
  data removes it.
- Shared links are encrypted, tamper-checked, validated and shown as plain text.
- The server sends a Content Security Policy, limits requests per address and
  per day, and trusts a proxy only when `TRUST_PROXY` is a number.
- Limits are held in memory: they reset on restart and are not shared between
  server instances. There is no login, so anyone can use up the daily total.
  Set a spending limit with Groq too.
- History, including share codes, is stored unencrypted in your browser.
- Leave passwords and private data out of requests.

## Limitations

- The quote check proves the words exist, not that the AI's summary means the
  same. Read each detail against its quote.
- Vague-word and gap detection use English word lists. They can miss things or
  flag words that are fine.
- The deliverable rule covers common wording such as "we want", "I need" and
  "build us". Other phrasing is left for you to confirm.
- History does not sync between devices.

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm` is not recognized | Install the Node.js LTS version, then open a new terminal |
| `running scripts is disabled on this system` | In PowerShell, use `npm.cmd install` and `npm.cmd start` |
| `Could not read package.json` | `cd` into the folder that contains `package.json` |
| `Cannot find package 'express'` | Run `npm install` |
| `EADDRINUSE` | Set `PORT=3001` in `.env` |
| Warning that a `GROQ_` setting is not set | Check that `.env` exists and holds that value |

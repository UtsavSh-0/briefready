import { createApp } from './lib/app.js';

const port = Number(process.env.PORT) || 3000;
createApp().listen(port, () => {
  console.log(`BriefReady is running at http://localhost:${port}`);
  for (const name of ['GROQ_API_KEY', 'GROQ_MODEL', 'GROQ_FALLBACK_MODEL']) {
    if (!process.env[name]) console.warn(`Warning: ${name} is not set.`);
  }
});

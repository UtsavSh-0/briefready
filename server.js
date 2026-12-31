import { fileURLToPath } from 'node:url';
import { createApp } from './lib/app.js';

if (!process.loadEnvFile) {
  console.error(`BriefReady needs Node 20.12 or newer. This is ${process.version}. Install the LTS version from https://nodejs.org`);
  process.exit(1);
}
try {
  process.loadEnvFile(fileURLToPath(new URL('.env', import.meta.url)));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.warn('No .env file found. Copy .env.example to .env and add your Groq key.');
}

const port = Number(process.env.PORT) || 3000;
createApp().listen(port, () => {
  console.log(`BriefReady is running at http://localhost:${port}`);
  for (const name of ['GROQ_API_KEY', 'GROQ_MODEL', 'GROQ_FALLBACK_MODEL']) {
    if (!process.env[name]) console.warn(`Warning: ${name} is not set.`);
  }
});

import 'express'; // Vercel only accepts an entry file that imports express
import { fileURLToPath } from 'node:url';
import { createApp } from './lib/app.js';

// Vercel imports the exported app and runs it as a function, with settings from
// the project's environment variables. Everywhere else this file starts a server.
const onVercel = !!process.env.VERCEL;

if (!onVercel) {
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
}

const app = createApp();
for (const name of ['GROQ_API_KEY', 'GROQ_MODEL', 'GROQ_FALLBACK_MODEL']) {
  if (!process.env[name]) console.warn(`Warning: ${name} is not set.`);
}

if (!onVercel) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`BriefReady is running at http://localhost:${port}`));
}

export default app;

import { Hono } from 'hono';
import type { HonoBindings, HonoVariables } from '@mastra/hono';

type MastraApp = Hono<{ Bindings: HonoBindings; Variables: HonoVariables }>;

let appPromise: Promise<MastraApp> | undefined;

async function loadMastraServer() {
  const [{ MastraServer }, { mastra }] = await Promise.all([import('@mastra/hono'), import('./mastra/index')]);

  const app = new Hono<{ Bindings: HonoBindings; Variables: HonoVariables }>();

  app.get('/health', (c) => c.json({ ok: true }));

  const server = new MastraServer({
    app,
    mastra,
    mcpOptions: {
      serverless: true,
    },
  });

  await server.init();

  return app;
}

function getMastraApp() {
  appPromise ??= loadMastraServer();
  return appPromise;
}

export default {
  async fetch(...args: Parameters<MastraApp['fetch']>) {
    const app = await getMastraApp();
    return app.fetch(...args);
  },
};

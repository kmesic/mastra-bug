import { Hono } from 'hono';
import { HonoBindings, HonoVariables, MastraServer } from '@mastra/hono';
import { mastra } from './mastra/index';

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

export default app;

import { router, json, error, db, ai, requireAuth, requireRole } from '@appdeploy/sdk';

const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const validUrl = (value: string) => {
  try { return ['https:', 'http:'].includes(new URL(value).protocol); }
  catch { return false; }
};

export const handler = router({
  'GET /api/_healthcheck': [async () => json({ ok: true, service: 'ZXH OFFICIAL' })],
  'GET /api/public/content': [async () => {
    const [projects, tools] = await Promise.all([
      db.list('zxh_projects', { limit: 50 }),
      db.list('zxh_tools', { limit: 50 })
    ]);
    return json({ projects: projects.items, tools: tools.items });
  }],
  'POST /api/contact': [async ({ body }) => {
    const input = body as { name?: string; email?: string; subject?: string; message?: string };
    const name = clean(input?.name, 80), email = clean(input?.email, 160);
    const subject = clean(input?.subject, 120), message = clean(input?.message, 4000);
    if (!name || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || !subject || message.length < 10)
      return error('Please enter valid contact details and a message of at least ten characters.', 400);
    const [id] = await db.add('zxh_messages', [{ name, email, subject, message, createdAt: new Date().toISOString(), status: 'new' }]);
    return id ? json({ ok: true, id }) : error('Message could not be saved.', 503);
  }],
  'POST /api/assistant': [async ({ body }) => {
    const message = clean((body as { message?: string })?.message, 1200);
    if (!message) return error('Message is required.', 400);
    try {
      const result = await ai.generate({
        system: 'You are ZXH OFFICIAL AI ASSISTANT. Help visitors understand ZXH OFFICIAL projects and tools. Be concise and honest. Developer: ZULQARNAIN X HAIDER. Projects: XURVYNA, ZXH Official Tools, ZXH Scam Checker, ZXH Music Player. Telegram: @zxhofficial. Never invent prices or claim private access.',
        prompt: message, maxTokens: 450, temperature: 0.5
      });
      return json({ reply: result.text });
    } catch (cause) {
      console.error('AI assistant failure', cause);
      return error('Assistant unavailable.', 503);
    }
  }],
  'GET /api/admin/messages': [requireAuth(), requireRole('owner'), async () => {
    const page = await db.list('zxh_messages', { limit: 100 });
    return json(page.items);
  }],
  'POST /api/admin/projects': [requireAuth(), requireRole('owner'), async ({ body }) => {
    const x = body as { title?: string; category?: string; url?: string; description?: string };
    const title = clean(x?.title, 80), category = clean(x?.category, 40);
    const url = clean(x?.url, 500), description = clean(x?.description, 500);
    if (!title || !category || !description || !validUrl(url)) return error('Complete all fields with a valid URL.', 400);
    const item = { id: 'p_' + crypto.randomUUID().replace(/-/g, '').slice(0, 18), title, category, url, description };
    const [id] = await db.add('zxh_projects', [item]);
    return id ? json(item, 201) : error('Save failed.', 503);
  }],
  'POST /api/admin/tools': [requireAuth(), requireRole('owner'), async ({ body }) => {
    const x = body as { title?: string; category?: string; url?: string; description?: string };
    const name = clean(x?.title, 80), category = clean(x?.category, 40);
    const url = clean(x?.url, 500), description = clean(x?.description, 500);
    if (!name || !category || !description || !validUrl(url)) return error('Complete all fields with a valid URL.', 400);
    const item = { id: 't_' + crypto.randomUUID().replace(/-/g, '').slice(0, 18), name, category, url, description };
    const [id] = await db.add('zxh_tools', [item]);
    return id ? json(item, 201) : error('Save failed.', 503);
  }]
});

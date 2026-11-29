import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { taskTitle } from './validation.js';

const sessionName = 'tasktrail_session';
const sessionWindow = 8 * 60 * 60 * 1000;
const hashToken = token => createHash('sha256').update(token).digest('hex');

function sessionToken(req) {
  const value = (req.get('cookie') ?? '').match(/(?:^|;\s*)tasktrail_session=([a-f0-9]{64})(?:;|$)/);
  return value?.[1];
}

export function createApp({ db, password, secureCookies = false }) {
  if (!password || password.length < 16) throw new Error('Set APP_PASSWORD to at least 16 characters.');
  const passwordSalt = randomBytes(16);
  const passwordKey = scryptSync(password, passwordSalt, 32);
  const cookie = { httpOnly: true, sameSite: 'strict', secure: secureCookies, path: '/' };
  const app = express();
  const api = express.Router();
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Content-Security-Policy', "default-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'");
    next();
  });

  app.use('/api', api);
  api.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    // A cross-origin browser must preflight requests with this header. This API grants no CORS access.
    if (['POST', 'PATCH', 'DELETE'].includes(req.method) && req.get('x-task-trail') !== '1') {
      return res.status(403).json({ error: 'Missing request header.' });
    }
    next();
  });
  api.use(express.json({ limit: '4kb' }));

  api.get('/health', async (req, res) => {
    try {
      await db.query('SELECT 1');
      res.json({ status: 'ok' });
    } catch (error) {
      console.error('Database health check failed', error.code ?? 'unknown');
      res.status(503).json({ status: 'unavailable' });
    }
  });

  const loginLimit = rateLimit({
    windowMs: 60_000,
    limit: 10,
    keyGenerator: () => 'single-owner',
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many attempts. Try again in a minute.' },
  });

  api.post('/login', loginLimit, async (req, res) => {
    const candidate = req.body?.password;
    if (typeof candidate !== 'string' || !timingSafeEqual(scryptSync(candidate, passwordSalt, 32), passwordKey)) {
      return res.status(401).json({ error: 'Incorrect passphrase.' });
    }
    const oldToken = sessionToken(req);
    if (oldToken) await db.query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(oldToken)]);
    await db.query('DELETE FROM sessions WHERE expires_at <= now()');
    const token = randomBytes(32).toString('hex');
    await db.query('INSERT INTO sessions (token_hash, expires_at) VALUES ($1, $2)', [
      hashToken(token),
      new Date(Date.now() + sessionWindow),
    ]);
    res.cookie(sessionName, token, { ...cookie, maxAge: sessionWindow }).sendStatus(204);
  });

  async function requireSession(req, res, next) {
    const token = sessionToken(req);
    if (token) {
      const result = await db.query(
        'SELECT 1 FROM sessions WHERE token_hash = $1 AND expires_at > now()',
        [hashToken(token)],
      );
      if (result.rowCount) return next();
    }
    return res.status(401).json({ error: 'Sign in to continue.' });
  }

  api.post('/logout', async (req, res) => {
    const token = sessionToken(req);
    if (token) await db.query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(token)]);
    res.clearCookie(sessionName, cookie).sendStatus(204);
  });

  api.get('/tasks', requireSession, async (req, res) => {
    const { rows } = await db.query('SELECT id, title, done FROM tasks ORDER BY id DESC');
    res.json(rows);
  });

  api.post('/tasks', requireSession, async (req, res) => {
    const title = taskTitle(req.body?.title);
    if (!title) return res.status(400).json({ error: 'Enter a title from 1 to 120 characters.' });
    const { rows } = await db.query(
      'INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, done',
      [title],
    );
    res.status(201).json(rows[0]);
  });

  api.patch('/tasks/:id', requireSession, async (req, res) => {
    const id = Number(req.params.id);
    const done = req.body?.done;
    if (!Number.isInteger(id) || id < 1 || id > 2147483647 || typeof done !== 'boolean') {
      return res.status(400).json({ error: 'Enter a valid task ID and completion value.' });
    }
    const { rows } = await db.query(
      'UPDATE tasks SET done = $1 WHERE id = $2 RETURNING id, title, done',
      [done, id],
    );
    if (!rows.length) return res.status(404).json({ error: 'Task not found.' });
    res.json(rows[0]);
  });

  api.use((req, res) => res.status(404).json({ error: 'API route not found.' }));
  api.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
    if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Request is too large.' });
    console.error('API request failed', req.method, error.code ?? 'unknown');
    res.status(500).json({ error: 'Something went wrong.' });
  });

  app.use(express.static(fileURLToPath(new URL('../dist/', import.meta.url))));
  return app;
}

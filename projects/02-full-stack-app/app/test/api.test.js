import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import pg from 'pg';
import { createApp } from '../server/app.js';
import { migrate } from '../server/db.js';

const testUrl = process.env.TEST_DATABASE_URL;

test('HTTP session and task lifecycle with PostgreSQL', { skip: !testUrl && 'Set TEST_DATABASE_URL' }, async t => {
  assert.ok(new URL(testUrl).pathname.endsWith('_test'), 'Use a dedicated database ending in _test.');
  const db = new pg.Pool({ connectionString: testUrl });
  let server;
  let createdId;
  t.after(async () => {
    try {
      if (server?.listening) await new Promise(resolve => server.close(resolve));
      if (createdId) await db.query('DELETE FROM tasks WHERE id = $1', [createdId]);
    } finally {
      await db.end();
    }
  });

  await migrate(db);
  await migrate(db);
  const password = 'test-only-example-passphrase';
  server = createApp({ db, password }).listen(0, '127.0.0.1');
  await once(server, 'listening');

  const url = `http://127.0.0.1:${server.address().port}/api`;
  let cookie = '';

  function request(path, { method = 'GET', body } = {}) {
    const headers = { 'X-Task-Trail': '1' };
    if (cookie) headers.Cookie = cookie;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(url + path, { method, headers, body: JSON.stringify(body) });
  }

  const health = await request('/health');
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: 'ok' });
  assert.equal((await request('/tasks')).status, 401);
  assert.equal((await fetch(url + '/login', { method: 'POST' })).status, 403);
  assert.equal((await request('/login', { method: 'POST', body: { password: 'wrong' } })).status, 401);
  const login = await request('/login', { method: 'POST', body: { password } });
  assert.equal(login.status, 204);
  const session = login.headers.get('set-cookie');
  assert.match(session, /HttpOnly/i);
  assert.match(session, /SameSite=Strict/i);
  cookie = session.split(';')[0];

  assert.equal((await request('/tasks', { method: 'POST', body: { title: ' ' } })).status, 400);
  const created = await request('/tasks', { method: 'POST', body: { title: '  Learn SQL  ' } });
  assert.equal(created.status, 201);
  const task = await created.json();
  createdId = task.id;
  assert.equal(task.title, 'Learn SQL');
  assert.equal(task.done, false);

  const response = await request(`/tasks/${task.id}`, { method: 'PATCH', body: { done: true } });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ...task, done: true });
  const tasks = await (await request('/tasks')).json();
  assert.ok(tasks.some(item => item.id === task.id && item.done));

  assert.equal((await request('/logout', { method: 'POST' })).status, 204);
  assert.equal((await request('/tasks')).status, 401);
});

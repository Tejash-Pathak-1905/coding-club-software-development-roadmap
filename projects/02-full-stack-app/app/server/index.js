import { createApp } from './app.js';
import { connect, migrate } from './db.js';

const db = connect();
db.on('error', error => console.error('Idle database connection error', error.code ?? 'unknown'));
const app = createApp({
  db,
  password: process.env.APP_PASSWORD,
  secureCookies: process.env.COOKIE_SECURE === 'true',
});

await migrate(db);
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const server = app.listen(port, host, () => console.log(`Task Trail listening on ${host}:${port}`));

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => server.close(() => db.end().catch(console.error)));
}

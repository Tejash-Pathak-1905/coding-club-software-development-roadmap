import { connect, migrate } from './db.js';

const pool = connect();
try {
  await migrate(pool);
  console.log('Database migrations are up to date.');
} finally {
  await pool.end();
}

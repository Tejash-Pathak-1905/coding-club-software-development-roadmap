import pg from 'pg';
import { readFile, readdir } from 'node:fs/promises';

export function connect() {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL.');
  return new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 5000,
  });
}

export async function migrate(pool) {
  const folder = new URL('./migrations/', import.meta.url);
  const files = (await readdir(folder)).filter(name => name.endsWith('.sql')).sort();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Only one app instance may apply migrations at a time.
    await client.query('SELECT pg_advisory_xact_lock(167802331)');
    await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)');
    const { rows } = await client.query('SELECT name FROM schema_migrations');
    const applied = new Set(rows.map(row => row.name));
    for (const name of files) {
      if (applied.has(name)) continue;
      await client.query(await readFile(new URL(name, folder), 'utf8'));
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [name]);
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

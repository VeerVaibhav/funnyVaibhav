import fs from 'node:fs';
import { neon } from '@neondatabase/serverless';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Set DATABASE_URL in .env before running setup-neon.mjs');
  process.exit(1);
}

const sql = neon(url);
const statements = fs
  .readFileSync('db/migrations/001_storage.sql', 'utf8')
  .split(';')
  .map((s) => s.trim())
  .filter(Boolean);

try {
  for (const stmt of statements) {
    await sql.query(stmt);
  }
  console.log('Neon tables created.');
} catch (err) {
  console.error('Database setup failed:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
}

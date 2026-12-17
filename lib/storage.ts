import { neon } from '@neondatabase/serverless';
import { currentConfig } from './config';

export function missingDatabase() {
  return !process.env.DATABASE_URL;
}

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('Set DATABASE_URL to connect Neon Postgres admin storage.');
  }
  return neon(url);
}

export const storage = {
  async profile() {
    const sql = getSql();
    const rows = await sql`SELECT value FROM settings WHERE id = 'profile' LIMIT 1`;
    return currentConfig(rows[0]?.value ? JSON.parse(rows[0].value as string) : null);
  },
  async saveProfile(value: unknown) {
    const sql = getSql();
    await sql`
      INSERT INTO settings (id, value)
      VALUES ('profile', ${JSON.stringify(value)})
      ON CONFLICT (id) DO UPDATE SET value = EXCLUDED.value
    `;
  },
  async session(token: string) {
    const sql = getSql();
    const rows = await sql`
      SELECT token FROM sessions
      WHERE token = ${token} AND expires > ${Date.now()}
      LIMIT 1
    `;
    return rows.length > 0;
  },
  async attempt(ip: string) {
    const sql = getSql();
    const rows = await sql`
      SELECT count, until FROM attempts WHERE ip = ${ip} LIMIT 1
    `;
    if (!rows.length) return undefined;
    return { count: Number(rows[0].count), until: Number(rows[0].until) };
  },
  async saveAttempt(ip: string, count: number, until: number) {
    const sql = getSql();
    await sql`
      INSERT INTO attempts (ip, count, until)
      VALUES (${ip}, ${count}, ${until})
      ON CONFLICT (ip) DO UPDATE SET count = EXCLUDED.count, until = EXCLUDED.until
    `;
  },
  async clearAttempt(ip: string) {
    const sql = getSql();
    await sql`DELETE FROM attempts WHERE ip = ${ip}`;
  },
  async clearExpired(now: number) {
    const sql = getSql();
    await sql`DELETE FROM sessions WHERE expires < ${now}`;
  },
  async saveSession(token: string, expires: number) {
    const sql = getSql();
    await sql`
      INSERT INTO sessions (token, expires)
      VALUES (${token}, ${expires})
      ON CONFLICT (token) DO UPDATE SET expires = EXCLUDED.expires
    `;
  },
  async deleteSession(token: string) {
    const sql = getSql();
    await sql`DELETE FROM sessions WHERE token = ${token}`;
  },
  async clearOtherSessions(keepToken: string) {
    const sql = getSql();
    await sql`DELETE FROM sessions WHERE token <> ${keepToken}`;
  },
  async passwordHash() {
    const sql = getSql();
    const rows = await sql`SELECT value FROM settings WHERE id = 'admin_password' LIMIT 1`;
    return (rows[0]?.value as string | undefined) || null;
  },
  async savePasswordHash(value: string) {
    const sql = getSql();
    await sql`
      INSERT INTO settings (id, value)
      VALUES ('admin_password', ${value})
      ON CONFLICT (id) DO UPDATE SET value = EXCLUDED.value
    `;
  },
};

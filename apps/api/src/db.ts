import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

type Query = (sql: string, params?: unknown[]) => Promise<{ rows: any[] }>;

// Runs a callback as one school. Postgres row-level security then
// only lets the callback see and change that school's rows.
export async function withSchool<T>(
  schoolId: string,
  fn: (q: Query) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.school_id', $1, true)", [schoolId]);
    const result = await fn((sql, params) => client.query(sql, params));
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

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

export interface LoginUser {
  id: string;
  school_id: string;
  name: string;
  email: string;
  role: string;
  password_hash: string;
}

// Finds one user by exact email, before any school is known.
// The login_lookup policy allows only this single-row read.
export async function findUserByEmail(email: string): Promise<LoginUser | undefined> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.login_email', $1, true)", [email]);
    const result = await client.query(
      "SELECT id, school_id, name, email, role, password_hash FROM users WHERE email = $1",
      [email]
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Pool } from "pg";

const dir = join(__dirname, "..", "migrations");

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const client = await pool.connect();
  try {
    await client.query(
      "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())"
    );
    const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
    const done = await client.query("SELECT name FROM schema_migrations");
    const applied = new Set<string>(done.rows.map((r) => r.name));

    // A database created before this runner existed already has the first two.
    if (applied.size === 0) {
      const existing = await client.query("SELECT to_regclass('public.schools') AS t");
      if (existing.rows[0].t) {
        for (const name of ["001_init.sql", "002_login_lookup.sql"]) {
          await client.query(
            "INSERT INTO schema_migrations (name) VALUES ($1) ON CONFLICT DO NOTHING",
            [name]
          );
          applied.add(name);
        }
      }
    }

    for (const file of files) {
      if (applied.has(file)) continue;
      const sql = readFileSync(join(dir, file), "utf8");
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
        await client.query("COMMIT");
        console.log("applied", file);
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      }
    }
    console.log("migrations up to date");
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(String(err));
  process.exit(1);
});

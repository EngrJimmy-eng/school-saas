import bcrypt from "bcryptjs";
import { pool, withSchool } from "../src/db";

const DEMO_PASSWORD = "demo-password-123";
const SCHOOLS = [
  "11111111-1111-1111-1111-111111111111",
  "22222222-2222-2222-2222-222222222222",
  "44444444-4444-4444-4444-444444444444",
];

async function main() {
  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);
  for (const id of SCHOOLS) {
    await withSchool(id, (q) => q("UPDATE users SET password_hash = $1", [hash]));
  }
  await pool.end();
  console.log("demo passwords set");
}

main();

import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app";
import { pool } from "./db";

const GREENFIELD = "11111111-1111-1111-1111-111111111111";
const RIVERDALE = "22222222-2222-2222-2222-222222222222";

const app = createApp();

async function namesFor(schoolId: string): Promise<string[]> {
  const res = await request(app).get("/students").set("x-school-id", schoolId);
  expect(res.status).toBe(200);
  return res.body.students.map((s: { name: string }) => s.name);
}

afterAll(async () => {
  await pool.end();
});

describe("tenant isolation through the API", () => {
  it("Greenfield sees only its own students", async () => {
    expect(await namesFor(GREENFIELD)).toEqual(["Amina Yusuf", "Chidi Eze", "Tunde Ade"]);
  });

  it("Riverdale sees only its own students", async () => {
    expect(await namesFor(RIVERDALE)).toEqual(["Kofi Boateng", "Zainab Musa"]);
  });

  it("the two schools share no students", async () => {
    const a = await namesFor(GREENFIELD);
    const b = await namesFor(RIVERDALE);
    expect(a.filter((name) => b.includes(name))).toEqual([]);
  });

  it("an unknown school sees nothing", async () => {
    expect(await namesFor("33333333-3333-3333-3333-333333333333")).toEqual([]);
  });

  it("rejects a missing school id", async () => {
    const res = await request(app).get("/students");
    expect(res.status).toBe(400);
  });

  it("rejects a malformed school id", async () => {
    const res = await request(app).get("/students").set("x-school-id", "not-a-uuid");
    expect(res.status).toBe(400);
  });
});

import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app";
import { pool } from "./db";

const app = createApp();
const PASSWORD = "demo-password-123";

async function tokenFor(email: string): Promise<string> {
  const res = await request(app).post("/auth/login").send({ email, password: PASSWORD });
  expect(res.status).toBe(200);
  return res.body.token;
}

async function get(path: string, token: string) {
  return request(app).get(path).set("Authorization", `Bearer ${token}`);
}

afterAll(async () => {
  await pool.end();
});

describe("classes and terms", () => {
  it("Friedel Kropfs sees only its own classes with student counts", async () => {
    const token = await tokenFor("chiamakaobison1960@yahoo.com");
    const res = await get("/classes", token);
    expect(res.status).toBe(200);
    const summary = res.body.classes.map(
      (c: { name: string; student_count: number }) => `${c.name}:${c.student_count}`
    );
    expect(summary).toEqual(["JSS 1A:2", "JSS 2B:1"]);
  });

  it("Riverdale College sees only its own classes", async () => {
    const token = await tokenFor("admin@riverdale.test");
    const res = await get("/classes", token);
    expect(res.status).toBe(200);
    const names = res.body.classes.map((c: { name: string }) => c.name);
    expect(names).toEqual(["Year 7", "Year 8"]);
  });

  it("Brilliant Christian School sees only its own classes", async () => {
    const token = await tokenFor("chriso@gmail.com");
    const res = await get("/classes", token);
    expect(res.status).toBe(200);
    const summary = res.body.classes.map(
      (c: { name: string; student_count: number }) => `${c.name}:${c.student_count}`
    );
    expect(summary).toEqual(["Primary 5A:2","Primary 6B:2", "Primary 6C:1"]);
  });

  it("two schools never share a class id", async () => {
    const a = await get("/classes", await tokenFor("chiamakaobison1960@yahoo.com"));
    const b = await get("/classes", await tokenFor("admin@riverdale.test"));
    const idsA: string[] = a.body.classes.map((c: { id: string }) => c.id);
    const idsB: string[] = b.body.classes.map((c: { id: string }) => c.id);
    expect(idsA.filter((id) => idsB.includes(id))).toEqual([]);
  });

  it("rejects /classes without a token", async () => {
    const res = await request(app).get("/classes");
    expect(res.status).toBe(401);
  });

  it("rejects /terms without a token", async () => {
    const res = await request(app).get("/terms");
    expect(res.status).toBe(401);
  });

  it("returns one session and three terms, one of them current", async () => {
    const token = await tokenFor("chiamakaobison1960@yahoo.com");
    const res = await get("/terms", token);
    expect(res.status).toBe(200);
    expect(res.body.sessions).toHaveLength(1);
    expect(res.body.terms).toHaveLength(3);
    const current = res.body.terms.filter((t: { is_current: boolean }) => t.is_current);
    expect(current).toHaveLength(1);
    expect(current[0].name).toBe("Second Term");
  });
});

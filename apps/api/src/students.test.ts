import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import { createApp } from "./app";
import { pool } from "./db";

const GREENFIELD = "11111111-1111-1111-1111-111111111111";
const RIVERDALE = "22222222-2222-2222-2222-222222222222";
const DEMO_PASSWORD = "demo-password-123";

const app = createApp();

async function loginAs(email: string, password = DEMO_PASSWORD) {
  return request(app).post("/auth/login").send({ email, password });
}

async function tokenFor(email: string): Promise<string> {
  const res = await loginAs(email);
  expect(res.status).toBe(200);
  return res.body.token;
}

async function namesWith(token: string): Promise<string[]> {
  const res = await request(app).get("/students").set("Authorization", `Bearer ${token}`);
  expect(res.status).toBe(200);
  return res.body.students.map((s: { name: string }) => s.name);
}

afterAll(async () => {
  await pool.end();
});

describe("login", () => {
  it("returns a token for valid credentials", async () => {
    const res = await loginAs("chiamakaobison1960@yahoo.com");
    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.schoolId).toBe(GREENFIELD);
    expect(res.body.user.password_hash).toBeUndefined();
  });

  it("rejects a wrong password", async () => {
    const res = await loginAs("chiamakaobison1960@yahoo.com", "wrong-password");
    expect(res.status).toBe(401);
  });

  it("rejects an unknown email with the same error", async () => {
    const res = await loginAs("nobody@greenfield.test");
    expect(res.status).toBe(401);
    expect(res.body.error).toBe("invalid email or password");
  });
});

describe("tenant isolation with tokens", () => {
  it("a Greenfield token sees only Greenfield students", async () => {
    const token = await tokenFor("chiamakaobison1960@yahoo.com");
    expect(await namesWith(token)).toEqual(["Amina Yusuf", "Chidi Eze", "Tunde Ade"]);
  });

  it("a Riverdale token sees only Riverdale students", async () => {
    const token = await tokenFor("admin@riverdale.test");
    expect(await namesWith(token)).toEqual(["Kofi Boateng", "Zainab Musa"]);
  });

  it("rejects a request with no token", async () => {
    const res = await request(app).get("/students");
    expect(res.status).toBe(401);
  });

  it("rejects a token signed with the wrong secret", async () => {
    const forged = jwt.sign(
      { sub: "x", schoolId: RIVERDALE, role: "admin" },
      "a-completely-different-secret-value-1234567890"
    );
    const res = await request(app).get("/students").set("Authorization", `Bearer ${forged}`);
    expect(res.status).toBe(401);
  });

  it("rejects an unsigned token that claims another school", async () => {
    const part = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
    const unsigned = `${part({ alg: "none", typ: "JWT" })}.${part({ sub: "x", schoolId: RIVERDALE, role: "admin" })}.`;
    const res = await request(app).get("/students").set("Authorization", `Bearer ${unsigned}`);
    expect(res.status).toBe(401);
  });

  it("ignores a spoofed x-school-id header", async () => {
    const token = await tokenFor("chiamakaobison1960@yahoo.com");
    const res = await request(app)
      .get("/students")
      .set("Authorization", `Bearer ${token}`)
      .set("x-school-id", RIVERDALE);
    expect(res.status).toBe(200);
    const names = res.body.students.map((s: { name: string }) => s.name);
    expect(names).toEqual(["Amina Yusuf", "Chidi Eze", "Tunde Ade"]);
  });
});

import { describe, it, expect } from "vitest";
import { login, getStudents } from "./api";

describe("api", () => {
  it("logs in a known user", async () => {
    const user = await login("admin@greenfield.test");
    expect(user?.name).toBe("Ada Okafor");
    expect(user?.role).toBe("admin");
  });

  it("returns null for an unknown email", async () => {
    expect(await login("nobody@test.com")).toBeNull();
  });

  it("only returns students from the requested school", async () => {
    const students = await getStudents("s1");
    expect(students.length).toBeGreaterThan(0);
    expect(students.every((s) => s.schoolId === "s1")).toBe(true);
  });

  it("returns no students for another school", async () => {
    expect(await getStudents("other-school")).toEqual([]);
  });
});

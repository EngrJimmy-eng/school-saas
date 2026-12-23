import { describe, it, expect } from "vitest";
import reducer, { loggedIn, loggedOut } from "./authSlice";
import type { User } from "../types";

const admin: User = {
  id: "u1",
  schoolId: "s1",
  name: "Chiamaka Obison",
  email: "chiamakaobison1960@yahoo.com",
  role: "admin",
};
const school = { id: "s1", name: "Friedel Kropfs" };

describe("authSlice", () => {
  it("starts with nothing stored", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual({
      user: null,
      token: null,
      school: null,
    });
  });

  it("stores the user, token and school on loggedIn", () => {
    const state = reducer(
      { user: null, token: null, school: null },
      loggedIn({ user: admin, token: "abc", school })
    );
    expect(state.user).toEqual(admin);
    expect(state.token).toBe("abc");
    expect(state.school).toEqual(school);
  });

  it("clears everything on loggedOut", () => {
    const state = reducer({ user: admin, token: "abc", school }, loggedOut());
    expect(state).toEqual({ user: null, token: null, school: null });
  });
});

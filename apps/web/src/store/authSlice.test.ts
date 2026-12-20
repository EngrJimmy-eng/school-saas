import { describe, it, expect } from "vitest";
import reducer, { loggedIn, loggedOut } from "./authSlice";
import type { User } from "../types";

const admin: User = {
  id: "u1",
  schoolId: "s1",
  name: "Ada Okafor",
  email: "chiamakaobison1960@yahoo.com",
  role: "admin",
};

describe("authSlice", () => {
  it("starts with no user and no token", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual({ user: null, token: null });
  });

  it("stores the user and token on loggedIn", () => {
    const state = reducer({ user: null, token: null }, loggedIn({ user: admin, token: "abc" }));
    expect(state.user).toEqual(admin);
    expect(state.token).toBe("abc");
  });

  it("clears both on loggedOut", () => {
    const state = reducer({ user: admin, token: "abc" }, loggedOut());
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });
});

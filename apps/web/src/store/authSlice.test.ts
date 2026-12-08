import { describe, it, expect } from "vitest";
import reducer, { loggedIn, loggedOut } from "./authSlice";
import type { User } from "../types";

const admin: User = {
  id: "u1",
  schoolId: "s1",
  name: "Ada Okafor",
  email: "admin@greenfield.test",
  role: "admin",
};

describe("authSlice", () => {
  it("starts with no user", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual({ user: null });
  });

  it("stores the user on loggedIn", () => {
    const state = reducer({ user: null }, loggedIn(admin));
    expect(state.user).toEqual(admin);
  });

  it("clears the user on loggedOut", () => {
    const state = reducer({ user: admin }, loggedOut());
    expect(state.user).toBeNull();
  });
});

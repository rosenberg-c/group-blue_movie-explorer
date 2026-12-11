// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vite-plus/test";
import {
  clearSession,
  getSession,
  getUsers,
  registerUser,
  saveSession,
  signInUser,
} from "./authStorage";

beforeEach(() => {
  localStorage.clear();
});

describe("authStorage", () => {
  it("registers and persists a user", () => {
    const result = registerUser({
      name: "Ada",
      email: "ada@example.com",
      password: "secret123",
    });

    expect(result).toEqual({
      ok: true,
      user: { name: "Ada", email: "ada@example.com", password: "secret123" },
    });
    expect(getUsers()).toHaveLength(1);
  });

  it("rejects a duplicate email (case-insensitive)", () => {
    registerUser({ name: "Ada", email: "ada@example.com", password: "x" });

    const result = registerUser({
      name: "Other",
      email: "ADA@example.com",
      password: "y",
    });

    expect(result).toEqual({ ok: false, reason: "email-taken" });
    expect(getUsers()).toHaveLength(1);
  });

  it("signs in with correct credentials", () => {
    registerUser({
      name: "Ada",
      email: "ada@example.com",
      password: "secret123",
    });

    expect(signInUser("ada@example.com", "secret123")).toEqual({
      ok: true,
      user: { name: "Ada", email: "ada@example.com", password: "secret123" },
    });
  });

  it("reports not-found for an unknown email", () => {
    expect(signInUser("nobody@example.com", "secret123")).toEqual({
      ok: false,
      reason: "not-found",
    });
  });

  it("reports wrong-password for a mismatched password", () => {
    registerUser({
      name: "Ada",
      email: "ada@example.com",
      password: "secret123",
    });

    expect(signInUser("ada@example.com", "wrong")).toEqual({
      ok: false,
      reason: "wrong-password",
    });
  });

  it("persists and clears the session", () => {
    expect(getSession()).toBeNull();

    saveSession({ name: "Ada", email: "ada@example.com" });
    expect(getSession()).toEqual({ name: "Ada", email: "ada@example.com" });

    clearSession();
    expect(getSession()).toBeNull();
  });
});

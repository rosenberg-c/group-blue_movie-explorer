// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vite-plus/test";
import {
  clearSession,
  getFavorites,
  getSession,
  getUsers,
  getWatchLater,
  isFavorite,
  isInWatchLater,
  registerUser,
  saveSession,
  signInUser,
  toggleFavorite,
  toggleWatchLater,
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
      user: {
        name: "Ada",
        email: "ada@example.com",
        password: "secret123",
        favorites: [],
        watchLater: [],
      },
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
      user: {
        name: "Ada",
        email: "ada@example.com",
        password: "secret123",
        favorites: [],
        watchLater: [],
      },
    });
  });

  it("signs in with a mixed-case, whitespace-padded email", () => {
    registerUser({
      name: "Ada",
      email: "Ada@Example.com",
      password: "secret123",
    });

    expect(signInUser("  aDA@eXAMPLE.cOM  ", "secret123")).toEqual({
      ok: true,
      user: {
        name: "Ada",
        email: "Ada@Example.com",
        password: "secret123",
        favorites: [],
        watchLater: [],
      },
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

  it("adds and removes favourites per user", () => {
    registerUser({ name: "Ada", email: "ada@example.com", password: "x" });

    expect(getFavorites("ada@example.com")).toEqual([]);
    expect(toggleFavorite("ada@example.com", 123)).toBe(true);
    expect(isFavorite("ada@example.com", 123)).toBe(true);
    expect(getFavorites("ada@example.com")).toEqual([123]);

    expect(toggleFavorite("ada@example.com", 123)).toBe(false);
    expect(isFavorite("ada@example.com", 123)).toBe(false);
    expect(getFavorites("ada@example.com")).toEqual([]);
  });

  it("keeps the watch later list separate from favourites", () => {
    registerUser({ name: "Ada", email: "ada@example.com", password: "x" });

    toggleFavorite("ada@example.com", 1);
    toggleWatchLater("ada@example.com", 2);

    expect(getFavorites("ada@example.com")).toEqual([1]);
    expect(getWatchLater("ada@example.com")).toEqual([2]);
    expect(isInWatchLater("ada@example.com", 2)).toBe(true);
    expect(isFavorite("ada@example.com", 2)).toBe(false);
  });
});

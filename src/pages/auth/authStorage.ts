export type StoredUser = {
  name: string;
  email: string;
  password: string;
  favorites?: number[];
  watchLater?: number[];
};

export type SessionUser = {
  name: string;
  email: string;
};

export type RegisterResult =
  | { ok: true; user: StoredUser }
  | { ok: false; reason: "email-taken" };

export type SignInResult =
  | { ok: true; user: StoredUser }
  | { ok: false; reason: "not-found" | "wrong-password" };

const USERS_KEY = "movie-explorer:users";
const SESSION_KEY = "movie-explorer:session";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export const getUsers = (): StoredUser[] => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
};

export const registerUser = (user: StoredUser): RegisterResult => {
  const users = getUsers();
  const email = normalizeEmail(user.email);

  if (users.some((existing) => normalizeEmail(existing.email) === email)) {
    return { ok: false, reason: "email-taken" };
  }

  const normalizedUser: StoredUser = {
    name: user.name.trim(),
    email: user.email.trim(),
    password: user.password,
    favorites: [],
    watchLater: [],
  };

  users.push(normalizedUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true, user: normalizedUser };
};

export const signInUser = (email: string, password: string): SignInResult => {
  const user = getUsers().find(
    (existing) => normalizeEmail(existing.email) === normalizeEmail(email),
  );

  if (!user) {
    return { ok: false, reason: "not-found" };
  }

  if (user.password !== password) {
    return { ok: false, reason: "wrong-password" };
  }

  return { ok: true, user };
};

export const getSession = (): SessionUser | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && "name" in parsed
      ? (parsed as SessionUser)
      : null;
  } catch {
    return null;
  }
};

export const saveSession = (user: SessionUser): void => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
};

export const clearSession = (): void => {
  localStorage.removeItem(SESSION_KEY);
};

const findUser = (email: string): StoredUser | undefined =>
  getUsers().find(
    (user) => normalizeEmail(user.email) === normalizeEmail(email),
  );

export const getFavorites = (email: string): number[] =>
  findUser(email)?.favorites ?? [];

export const getWatchLater = (email: string): number[] =>
  findUser(email)?.watchLater ?? [];

export const isFavorite = (email: string, movieId: number): boolean =>
  getFavorites(email).includes(movieId);

export const isInWatchLater = (email: string, movieId: number): boolean =>
  getWatchLater(email).includes(movieId);

const toggleList = (
  email: string,
  movieId: number,
  listKey: "favorites" | "watchLater",
): boolean => {
  const users = getUsers();
  const user = users.find(
    (existing) => normalizeEmail(existing.email) === normalizeEmail(email),
  );

  if (!user) {
    return false;
  }

  const list = user[listKey] ?? [];
  const exists = list.includes(movieId);
  user[listKey] = exists
    ? list.filter((id) => id !== movieId)
    : [...list, movieId];
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return !exists;
};

export const toggleFavorite = (email: string, movieId: number): boolean =>
  toggleList(email, movieId, "favorites");

export const toggleWatchLater = (email: string, movieId: number): boolean =>
  toggleList(email, movieId, "watchLater");

import { afterEach, describe, expect, it, vi } from "vite-plus/test";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("TMDB API missing token", () => {
  it.each([
    ["getPopular", (api: typeof import("./api")) => api.getPopular()],
    [
      "searchMovies",
      (api: typeof import("./api")) => api.searchMovies("query"),
    ],
    ["getUpcoming", (api: typeof import("./api")) => api.getUpcoming()],
    ["getTopRated", (api: typeof import("./api")) => api.getTopRated()],
    ["getMovieById", (api: typeof import("./api")) => api.getMovieById(123)],
  ] as const)("%s rejects before requesting", async (_name, call) => {
    vi.stubEnv("VITE_TMDB_READ_ACCESS_TOKEN", "");
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const api = await import("./api");

    await expect(call(api)).rejects.toThrow(
      "TMDB_READ_ACCESS_TOKEN is missing",
    );
    expect(fetch).not.toHaveBeenCalled();
  });
});

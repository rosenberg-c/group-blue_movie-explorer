import { describe, expect, it } from "vite-plus/test";
import type { PopularMovie } from "../../../api/types";
import { mapMovieToCardMovie } from "./mapMovieToCardMovie";

describe("mapPopularMovieToCardMovie", () => {
  it("maps an API-shaped popular movie to card fields", () => {
    const movie: PopularMovie = {
      id: 123,
      title: "Example",
      overview: "An example movie.",
      original_language: "fr",
      poster_path: "/poster.jpg",
      vote_average: 7.5,
      vote_count: 1200,
      popularity: 96.4,
      release_date: "2024-01-02",
    };

    expect(mapMovieToCardMovie(movie)).toEqual({
      id: 123,
      title: "Example",
      overview: "An example movie.",
      posterUrl: "https://image.tmdb.org/t/p/w500/poster.jpg",
      language: "fr",
      voteAverage: 7.5,
      voteCount: 1200,
      popularity: 96.4,
      releaseDate: "2024-01-02",
    });
  });

  it("returns null when the movie has no id", () => {
    expect(mapMovieToCardMovie({})).toBeNull();
  });

  it("handles missing and empty optional fields without losing a zero vote", () => {
    expect(
      mapMovieToCardMovie({
        id: 0,
        title: "",
        overview: "",
        original_title: "Original",
        poster_path: "",
        original_language: "",
        vote_average: 0,
        vote_count: 0,
        popularity: 0,
        release_date: "",
      }),
    ).toEqual({
      id: 0,
      title: "Original",
      overview: "",
      posterUrl: null,
      language: "Unknown",
      voteAverage: 0,
      voteCount: 0,
      popularity: 0,
      releaseDate: "Unknown",
    });
    expect(mapMovieToCardMovie({ id: 456 })).toEqual({
      id: 456,
      title: "Untitled",
      overview: "",
      posterUrl: null,
      language: "Unknown",
      voteAverage: null,
      voteCount: null,
      popularity: null,
      releaseDate: "Unknown",
    });
  });
});

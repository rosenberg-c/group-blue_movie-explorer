import { describe, expect, it } from "vite-plus/test";
import type { PopularMovie } from "../../../api/types";
import { mapMovieToCardMovie } from "./mapMovieToCardMovie";

describe("mapPopularMovieToCardMovie", () => {
  it("maps an API-shaped popular movie to card fields", () => {
    const movie: PopularMovie = {
      id: 123,
      title: "Example",
      original_language: "fr",
      poster_path: "/poster.jpg",
      vote_average: 7.5,
      release_date: "2024-01-02",
    };

    expect(mapMovieToCardMovie(movie)).toEqual({
      id: 123,
      title: "Example",
      posterUrl: "https://image.tmdb.org/t/p/w500/poster.jpg",
      language: "fr",
      voteAverage: 7.5,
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
        original_title: "Original",
        poster_path: "",
        original_language: "",
        vote_average: 0,
        release_date: "",
      }),
    ).toEqual({
      id: 0,
      title: "Original",
      posterUrl: null,
      language: "Unknown",
      voteAverage: 0,
      releaseDate: "Unknown",
    });
    expect(mapMovieToCardMovie({ id: 456 })).toEqual({
      id: 456,
      title: "Untitled",
      posterUrl: null,
      language: "Unknown",
      voteAverage: null,
      releaseDate: "Unknown",
    });
  });
});

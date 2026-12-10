import { describe, expect, it } from "vite-plus/test";
import type { PopularMovie } from "../../../api/types";
import { movieSort } from "../components/MovieFilterBar/movieSort";
import { availableYears, filterMovies } from "./filterMovies";

const movies: PopularMovie[] = [
  { id: 1, release_date: "2024-01-02", popularity: 12 },
  { id: 2, release_date: "2023-12-31" },
  { id: 3, release_date: "2024-07-08", popularity: 12 },
  { id: 4, release_date: "", popularity: 2 },
  { id: 5, popularity: 0 },
  { id: 6, release_date: "2024-1-02" },
];

const ids = (items: PopularMovie[]) => items.map((movie) => movie.id);

describe("availableYears", () => {
  it("returns distinct descending years, excluding missing and malformed dates", () => {
    expect(availableYears(movies)).toEqual(["2024", "2023"]);
    expect(availableYears([])).toEqual([]);
  });
});

describe("filterMovies", () => {
  it("filters by exact release year and retains source order when unsorted", () => {
    expect(ids(filterMovies(movies, "2024", movieSort.none))).toEqual([1, 3]);
    expect(ids(filterMovies(movies, "2022", movieSort.none))).toEqual([]);
    expect(ids(filterMovies(movies, "", movieSort.none))).toEqual([]);
  });

  it("includes all movies, including undated and malformed dates, when year is null", () => {
    expect(ids(filterMovies(movies, null, movieSort.none))).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  it.each([
    [movieSort.popularityDescending, [1, 3, 4, 5, 2, 6]],
    [movieSort.popularityAscending, [5, 4, 1, 3, 2, 6]],
  ])("sorts %s stably and puts missing popularity last", (sort, expected) => {
    expect(ids(filterMovies(movies, null, sort))).toEqual(expected);
  });

  it("sorts only movies matching the selected year", () => {
    expect(
      ids(filterMovies(movies, "2024", movieSort.popularityAscending)),
    ).toEqual([1, 3]);
  });

  it("does not mutate the source array or return it directly", () => {
    const source = [...movies];
    const originalOrder = ids(source);
    for (const sort of Object.values(movieSort)) {
      const result = filterMovies(source, null, sort);
      expect(result).not.toBe(source);
      expect(ids(source)).toEqual(originalOrder);
    }
    expect(availableYears(source)).toEqual(["2024", "2023"]);
    expect(ids(source)).toEqual(originalOrder);
  });
});

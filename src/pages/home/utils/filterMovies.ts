import type { PopularMovie } from "../../../api/types";
import {
  movieSort,
  type MovieSort,
} from "../components/MovieFilterBar/movieSort";

const releaseYear = (movie: PopularMovie): string | null => {
  const date = movie.release_date;
  return date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date.slice(0, 4) : null;
};

export const availableYears = (movies: PopularMovie[]): string[] =>
  [...new Set(movies.map(releaseYear).filter((year) => year !== null))].sort(
    (a, b) => b.localeCompare(a),
  );

export const filterMovies = (
  movies: PopularMovie[],
  year: string | null,
  sort: MovieSort,
): PopularMovie[] => {
  const filtered = movies.filter(
    (movie) => year === null || releaseYear(movie) === year,
  );
  if (sort === movieSort.none) return filtered;

  return filtered.sort((a, b) => {
    const aPopularity = a.popularity;
    const bPopularity = b.popularity;
    if (aPopularity == null && bPopularity == null) return 0;
    if (aPopularity == null) return 1;
    if (bPopularity == null) return -1;
    return sort === movieSort.popularityDescending
      ? bPopularity - aPopularity
      : aPopularity - bPopularity;
  });
};

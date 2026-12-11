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

  return filtered
    .map((movie, index) => ({ movie, index }))
    .sort((a, b) => {
      const aPopularity = a.movie.popularity;
      const bPopularity = b.movie.popularity;
      if (aPopularity == null && bPopularity == null) return a.index - b.index;
      if (aPopularity == null) return 1;
      if (bPopularity == null) return -1;
      const difference =
        sort === movieSort.popularityDescending
          ? bPopularity - aPopularity
          : aPopularity - bPopularity;
      return difference || a.index - b.index;
    })
    .map(({ movie }) => movie);
};

import { tmdbImageBaseUrl } from "../../../api/images";
import type { PopularMovie } from "../../../api/types";
import type { CardMovie } from "../components/CardMovie/CardMovie";
import { homeContent } from "../Home.content";

const posterSize = "w500";

export const mapPopularMovieToCardMovie = (
  movie: PopularMovie,
): CardMovie | null => {
  if (movie.id == null) return null;

  return {
    id: movie.id,
    title:
      movie.title || movie.original_title || homeContent.movieFallback.title,
    posterUrl: movie.poster_path
      ? `${tmdbImageBaseUrl}/${posterSize}${movie.poster_path}`
      : null,
    language: movie.original_language || homeContent.movieFallback.language,
    voteAverage: movie.vote_average ?? null,
    releaseDate: movie.release_date || homeContent.movieFallback.releaseDate,
  };
};

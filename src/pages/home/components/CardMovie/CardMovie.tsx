import { useState } from "react";
import { cardContent } from "./CardMovie.content";
import "./CardMovie.css";

export type CardMovie = {
  id: number;
  title: string;
  posterUrl: string | null;
  language: string;
  voteAverage: number | null;
  releaseDate: string;
};

type CardMovieProps = {
  movie: CardMovie;
};

export const CardMovie = ({ movie }: CardMovieProps) => {
  const [failedPosterUrl, setFailedPosterUrl] = useState<string | null>(null);
  const posterUrl =
    movie.posterUrl !== failedPosterUrl ? movie.posterUrl : null;
  return (
    <article className="movie-card">
      <div className="movie-card__poster">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={cardContent.posterAlt(movie.title)}
            onError={() => setFailedPosterUrl(posterUrl)}
          />
        ) : (
          <span>{cardContent.posterUnavailable}</span>
        )}
      </div>
      <div className="movie-card__info">
        <h2>{movie.title}</h2>
        <dl>
          <div>
            <dt>{cardContent.language}</dt>
            <dd>{movie.language}</dd>
          </div>
          <div>
            <dt>{cardContent.voteAverage}</dt>
            <dd>
              {movie.voteAverage === null
                ? cardContent.unrated
                : movie.voteAverage.toFixed(1)}
            </dd>
          </div>
          <div>
            <dt>{cardContent.releaseDate}</dt>
            <dd>{movie.releaseDate}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
};

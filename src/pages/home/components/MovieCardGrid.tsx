import type { PopularMovie } from "../../../api/types";
import { mapMovieToCardMovie } from "../utils/mapMovieToCardMovie";
import { CardMovie } from "./CardMovie/CardMovie";
import "./MovieCardGrid.css";

type MovieCardGridProps = {
  movies: PopularMovie[];
};

export const MovieCardGrid = ({ movies }: MovieCardGridProps) => (
  <div className="movie-card-grid">
    {movies
      .map(mapMovieToCardMovie)
      .filter((movie) => movie != null)
      .map((movie) => (
        <CardMovie key={movie.id} movie={movie} />
      ))}
  </div>
);

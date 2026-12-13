import { Navigate } from "react-router";
import { useAuth } from "../../features/auth/authContext";
import { useLibraryMovies } from "../../features/library/useLibraryMovies";
import { paths } from "../../routes";
import { CardMovie } from "../home/components/CardMovie/CardMovie";
import { mapMovieToCardMovie } from "../home/utils/mapMovieToCardMovie";
import { watchLaterContent } from "./WatchLater.content";
import "./WatchLater.css";

export const WatchLater = () => {
  const { isAuthenticated } = useAuth();
  const { movies, loading, error } = useLibraryMovies("watchLater");

  if (!isAuthenticated) {
    return <Navigate to={paths.auth} replace />;
  }

  return (
    <main className="watch-later-page">
      <section aria-labelledby="watch-later-title">
        <h1 id="watch-later-title">{watchLaterContent.title}</h1>
      </section>

      {loading ? (
        <p className="watch-later-page__status">
          {watchLaterContent.loadingText}
        </p>
      ) : error ? (
        <p className="watch-later-page__error" role="alert">
          {watchLaterContent.errorPrefix} {error}
        </p>
      ) : movies.length === 0 ? (
        <p className="watch-later-page__status">
          {watchLaterContent.emptyText}
        </p>
      ) : (
        <div className="watch-later-grid">
          {movies
            .map(mapMovieToCardMovie)
            .filter((movie) => movie != null)
            .map((movie) => (
              <CardMovie key={movie.id} movie={movie} />
            ))}
        </div>
      )}
    </main>
  );
};

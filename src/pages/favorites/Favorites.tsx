import { Navigate } from "react-router";
import { useAuth } from "../../features/auth/authContext";
import { useLibraryMovies } from "../../features/library/useLibraryMovies";
import { paths } from "../../routes";
import { MovieCardGrid } from "../../components/MovieCardGrid/MovieCardGrid";
import { favoritesContent } from "./Favorites.content";
import "./Favorites.css";

export const Favorites = () => {
  const { isAuthenticated } = useAuth();
  const { movies, loading, error } = useLibraryMovies("favorites");

  if (!isAuthenticated) {
    return <Navigate to={paths.auth} replace />;
  }

  return (
    <main className="favorites-page">
      <section aria-labelledby="favorites-title">
        <h1 id="favorites-title">{favoritesContent.title}</h1>
      </section>

      {loading ? (
        <p className="favorites-page__status">{favoritesContent.loadingText}</p>
      ) : error ? (
        <p className="favorites-page__error" role="alert">
          {favoritesContent.errorPrefix} {error}
        </p>
      ) : movies.length === 0 ? (
        <p className="favorites-page__status">{favoritesContent.emptyText}</p>
      ) : (
        <MovieCardGrid movies={movies} />
      )}
    </main>
  );
};

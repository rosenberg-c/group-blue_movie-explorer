import { Link, Navigate } from "react-router";
import { useAuth } from "../../features/auth/authContext";
import { paths } from "../../routes";
import { CardMovie } from "../home/components/CardMovie/CardMovie";
import { homeContent } from "../home/Home.content";
import { useHomeMovies } from "../home/useHomeMovies";
import { mapMovieToCardMovie } from "../home/utils/mapMovieToCardMovie";
import { accountContent } from "./Account.content";
import "./Account.css";

export const Account = () => {
  const { session, isAuthenticated, signOut } = useAuth();
  const { movies, loading, error } = useHomeMovies();

  if (!isAuthenticated || !session) {
    return <Navigate to={paths.auth} replace />;
  }

  return (
    <main className="account-page">
      <section className="account-hero" aria-labelledby="account-title">
        <h1 id="account-title">{accountContent.welcome(session.name)}</h1>
      </section>

      <section
        className="account-actions"
        aria-label={accountContent.actionsLabel}
      >
        <Link className="account-action" to={paths.favorites}>
          {accountContent.links.favorites}
        </Link>
        <Link className="account-action" to={paths.watchLater}>
          {accountContent.links.watchLater}
        </Link>
        <button
          className="account-action account-action--signout"
          type="button"
          onClick={signOut}
        >
          {accountContent.signOut}
        </button>
      </section>

      <header className="account-page__header">
        <h2>{accountContent.popularTitle}</h2>
      </header>

      {loading ? (
        <p className="account-page__status">{homeContent.loadingText}</p>
      ) : error ? (
        <p className="account-page__error" role="alert">
          {homeContent.errorPrefix} {error}
        </p>
      ) : movies.length === 0 ? (
        <p className="account-page__status">{homeContent.emptyText}</p>
      ) : (
        <div className="account-movie-grid">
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

import { CardMovie } from "./components/CardMovie/CardMovie";
import { homeContent } from "./Home.content";
import { useHomeMovies } from "./useHomeMovies";
import { mapPopularMovieToCardMovie } from "./utils/mapPopularMovieToCardMovie";
import "./Home.css";

export const Home = () => {
  const { query, movies, loading, error } = useHomeMovies();

  if (loading) {
    return (
      <main className="home-page">
        <p className="home-page__status">
          {query ? homeContent.search.loadingText : homeContent.loadingText}
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="home-page" role="alert">
        <p className="home-page__error">
          {homeContent.errorPrefix} {error}
        </p>
      </main>
    );
  }
  const mappedMovies = movies
    .map(mapPopularMovieToCardMovie)
    .filter((m) => m != null);

  return (
    <main className="home-page">
      {movies.length === 0 ? (
        <p className="home-page__status">
          {query ? homeContent.search.emptyText : homeContent.emptyText}
        </p>
      ) : (
        <div className="home-movie-grid">
          {mappedMovies.map((movie) => (
            <CardMovie key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;

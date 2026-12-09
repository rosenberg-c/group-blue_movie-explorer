import { CardMovie } from "./components/CardMovie/CardMovie";
import { homeContent } from "./Home.content";
import { getPopular } from "../../api/api";
import { useEffect, useState } from "react";
import type { PopularMovie } from "../../api/types";
import { mapPopularMovieToCardMovie } from "./utils/mapPopularMovieToCardMovie";
import "./Home.css";

export const Home = () => {
  const [movies, setMovies] = useState<PopularMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError(null);
        const data = await getPopular();
        if (isActive) {
          data && setMovies(data);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error ? err.message : homeContent.defaultError,
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      isActive = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="home-page">
        <p className="home-page__status">{homeContent.loadingText}</p>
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
        <p className="home-page__status">{homeContent.emptyText}</p>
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

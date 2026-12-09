import { CardMovie } from "./components/CardMovie/CardMovie";
import { homeContent } from "./Home.content";
import { getPopular, searchMovies } from "../../api/api";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { PopularMovie } from "../../api/types";
import { mapPopularMovieToCardMovie } from "./utils/mapPopularMovieToCardMovie";
import "./Home.css";

export const Home = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? null;

  const [movies, setMovies] = useState<PopularMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadMovies() {
      try {
        setLoading(true);
        setError(null);
        setMovies([]);
        const data = query ? await searchMovies(query) : await getPopular();
        if (isActive) {
          setMovies(data ?? []);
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

    void loadMovies();

    return () => {
      isActive = false;
    };
  }, [query]);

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

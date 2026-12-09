import { homeContent } from "./Home.content";
import { getPopular } from "../../api/api";
import { useEffect, useState } from "react";

type PopularMovie = Awaited<ReturnType<typeof getPopular>>[number];
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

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
          setMovies(data);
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

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-hero-title">
        <h1 id="home-hero-title">{homeContent.hero.title}</h1>
        <p>{homeContent.hero.description}</p>
      </section>

      <header className="home-page__header">
        <h2>{homeContent.pageTitle}</h2>
      </header>

      {movies.length === 0 ? (
        <p className="home-page__status">{homeContent.emptyText}</p>
      ) : (
        <section className="movies-grid">
          {movies.map((movie, index) => (
            <article key={movie.id ?? index} className="movie-card">
              {movie.poster_path ? (
                <img
                  className="movie-card__poster"
                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.title ?? homeContent.posterAltFallback}
                  loading="lazy"
                />
              ) : (
                <div className="movie-card__poster movie-card__poster--empty">
                  {homeContent.noPosterText}
                </div>
              )}

              <div className="movie-card__body">
                <h3 className="movie-card__title">
                  {movie.title ?? homeContent.untitledMovie}
                </h3>
                <p className="movie-card__meta">
                  <span>
                    ⭐{" "}
                    {movie.vote_average
                      ? movie.vote_average.toFixed(1)
                      : homeContent.ratingFallback}
                  </span>
                  <span>
                    {movie.release_date?.slice(0, 4) ??
                      homeContent.yearFallback}
                  </span>
                </p>
                <p className="movie-card__overview">
                  {movie.overview || homeContent.noOverviewText}
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
};

export default Home;

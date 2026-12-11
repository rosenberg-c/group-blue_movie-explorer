import { useMemo, useState } from "react";
import { CardMovie } from "./components/CardMovie/CardMovie";
import { MovieFilterBar } from "./components/MovieFilterBar/MovieFilterBar";
import {
  movieSort,
  type MovieSort,
} from "./components/MovieFilterBar/movieSort";
import { homeContent } from "./Home.content";
import { useHomeMovies } from "./useHomeMovies";
import { availableYears, filterMovies } from "./utils/filterMovies";
import { mapMovieToCardMovie } from "./utils/mapMovieToCardMovie";
import "./Home.css";

export const Home = () => {
  const { query, movies, loading, error } = useHomeMovies();
  const [year, setYear] = useState<string | null>(null);
  const [sort, setSort] = useState<MovieSort>(movieSort.none);
  const [previousMovies, setPreviousMovies] = useState(movies);
  const years = useMemo(() => availableYears(movies), [movies]);
  const selectedYear = year !== null && years.includes(year) ? year : null;

  if (!loading && !error && movies !== previousMovies) {
    setPreviousMovies(movies);
    if (year !== selectedYear) setYear(selectedYear);
  }

  const visibleMovies = filterMovies(movies, selectedYear, sort);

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

  return (
    <main className="home-page">
      {movies.length === 0 ? (
        <p className="home-page__status">
          {query ? homeContent.search.emptyText : homeContent.emptyText}
        </p>
      ) : (
        <>
          <MovieFilterBar
            years={years}
            year={selectedYear}
            onYearChange={setYear}
            sort={sort}
            onSortChange={setSort}
          />
          {visibleMovies.length === 0 ? (
            <p className="home-page__status">{homeContent.filteredEmptyText}</p>
          ) : (
            <div className="home-movie-grid">
              {visibleMovies
                .map(mapMovieToCardMovie)
                .filter((movie) => movie != null)
                .map((movie) => (
                  <CardMovie key={movie.id} movie={movie} />
                ))}
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default Home;

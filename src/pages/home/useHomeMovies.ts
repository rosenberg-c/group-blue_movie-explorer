import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import {
  getPopular,
  getUpcoming,
  getTopRated,
  searchMovies,
} from "../../api/api"; // Added: getUpcoming + getTopRated
import type { PopularMovie } from "../../api/types";
import { homeContent } from "./Home.content";

export const useHomeMovies = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? null;
  const genreId = searchParams.get("genre"); // Added: read genre from URL, e.g. ?genre=28
  const type = searchParams.get("type"); // Added: read type from URL, e.g. ?type=upcoming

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

        // Added: choose which API to call based on URL
        // Priority: Search > Upcoming > Top Rated > Popular
        let data;
        if (query) {
          data = await searchMovies(query);
        } else if (type === "upcoming") {
          data = await getUpcoming();
        } else if (type === "top-rated") {
          data = await getTopRated();
        } else {
          data = await getPopular();
        }

        if (isActive) {
          // Added: filter by genre, only when not searching
          let result = [...(data ?? [])];
          if (genreId && !query) {
            const genreNumber = Number(genreId);
            result = result.filter((movie: any) =>
              movie.genre_ids?.includes(genreNumber),
            );
          }
          setMovies(result);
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
  }, [query, genreId, type]); // Added: refetch when genreId or type changes

  return { query, movies, loading, error };
};

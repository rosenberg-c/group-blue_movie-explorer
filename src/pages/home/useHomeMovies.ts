import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { getPopular, searchMovies } from "../../api/api";
import type { PopularMovie } from "../../api/types";
import { homeContent } from "./Home.content";

export const useHomeMovies = () => {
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

  return { query, movies, loading, error };
};

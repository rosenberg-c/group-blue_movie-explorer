import { useEffect, useState } from "react";
import { getMovieById } from "../../api/api";
import type { PopularMovie } from "../../api/types";
import { getFavorites, getWatchLater } from "../../pages/auth/authStorage";
import { useAuth } from "../auth/authContext";

export type LibraryKind = "favorites" | "watchLater";

export const useLibraryMovies = (kind: LibraryKind) => {
  const { session } = useAuth();
  const [movies, setMovies] = useState<PopularMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadMovies() {
      if (!session) {
        setMovies([]);
        setLoading(false);
        return;
      }

      const ids =
        kind === "favorites"
          ? getFavorites(session.email)
          : getWatchLater(session.email);

      if (ids.length === 0) {
        setMovies([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const results = await Promise.allSettled(
          ids.map((id) => getMovieById(id)),
        );
        if (isActive) {
          setMovies(
            results.flatMap((result) =>
              result.status === "fulfilled" ? [result.value] : [],
            ),
          );
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : "Failed to load");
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
  }, [kind, session]);

  return { movies, loading, error };
};

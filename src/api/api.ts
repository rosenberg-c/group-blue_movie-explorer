import { Api } from "./generated/tmdb.generated";
import type { PopularMovie, PopularResults } from "./types";

const token = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;
const api = new Api<string>({
  securityWorker: (value) => ({
    headers: { Authorization: `Bearer ${value}` },
  }),
});
api.setSecurityData(token);

function requireToken(): void {
  if (!token) throw new Error("TMDB_READ_ACCESS_TOKEN is missing");
}

export async function getPopular(): Promise<PopularResults> {
  requireToken();

  const result = await api.v3.moviePopularList({ page: 1 });
  return result.data.results ?? [];
}

export async function searchMovies(query: string): Promise<PopularResults> {
  requireToken();

  const result = await api.v3.searchMovie({ query, page: 1 });
  return result.data.results ?? [];
}

export async function getUpcoming(): Promise<PopularResults> {
  requireToken();

  const result = await api.v3.movieUpcomingList({ page: 1 });
  return result.data.results ?? [];
}

export async function getTopRated(): Promise<PopularResults> {
  requireToken();

  const result = await api.v3.movieTopRatedList({ page: 1 });
  return result.data.results ?? [];
}

export async function getMovieById(id: number): Promise<PopularMovie> {
  requireToken();

  const result = await api.v3.movieDetails(id);
  return result.data as PopularMovie;
}

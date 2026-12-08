import type { V3 } from "./generated/tmdb.generated";

export type PopularResults = V3.MoviePopularList.ResponseBody["results"];
export type PopularMovie = NonNullable<PopularResults>[number];

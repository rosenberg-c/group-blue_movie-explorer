export const movieSort = {
  none: "none",
  popularityDescending: "popularity-descending",
  popularityAscending: "popularity-ascending",
} as const;

export type MovieSort = (typeof movieSort)[keyof typeof movieSort];

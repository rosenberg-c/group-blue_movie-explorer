export const cardContent = {
  poster: {
    alt: (title: string) => `${title} poster`,
    unavailable: "Poster unavailable",
  },
  metadata: {
    language: "Language",
    voteAverage: "Vote average",
    voteCount: "Votes",
    popularity: "Popularity",
    releaseDate: "Release date",
    unrated: "Unrated",
    unavailable: "N/A",
  },
  details: {
    open: (title: string) => `Open details for ${title}`,
    close: "Close movie details",
    closeButton: "Close",
    overviewUnavailable: "No description available.",
  },
  actions: {
    label: "Movie actions",
    favourite: "Favourite",
    watchLater: "Watch later",
  },
  authPrompt: {
    label: "Sign in required",
    message: (destination: string) =>
      `To save this movie to ${destination}, you need to be logged in.`,
    favouritesDestination: "your favourites",
    watchLaterDestination: "your watch later list",
    accountQuestion: "Do you already have an account?",
    choices: "Authentication options",
    signIn: "Sign in",
    createAccount: "Create account",
    cancel: "Cancel",
  },
} as const;

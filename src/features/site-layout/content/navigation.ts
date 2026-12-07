import { paths } from "../../../routes";

export const navigation = [
  { to: paths.home, label: "Home" },
  { to: paths.auth, label: "Auth" },
  { to: paths.favorites, label: "Favorites" },
  { to: paths.watchLater, label: "Watch Later" },
] as const;

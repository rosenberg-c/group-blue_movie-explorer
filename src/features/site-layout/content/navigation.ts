import { paths } from "../../../routes";

export type NavigationLink = {
  to: string;
  label: string;
};

export const getNavigation = (isAuthenticated: boolean): NavigationLink[] => [
  { to: paths.home, label: "Home" },
  ...(isAuthenticated
    ? [
        { to: paths.account, label: "My Account" },
        { to: paths.favorites, label: "Favorites" },
        { to: paths.watchLater, label: "Watch Later" },
      ]
    : [{ to: paths.auth, label: "Auth" }]),
];

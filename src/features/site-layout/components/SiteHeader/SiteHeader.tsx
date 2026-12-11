import { Clapperboard, Menu, Moon, Search, Sun, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useEffect, useState, type Ref, type SubmitEvent } from "react";
import { getNavigation } from "../../content/navigation";
import { paths } from "../../../../routes";
import "./SiteHeader.css";
import { headerContent } from "./Header.content";
import { useAuth } from "../../../auth/authContext";

// SiteHeader component - Top bar with logo, theme toggle and navigation
export const SiteHeader = ({ headerRef }: { headerRef?: Ref<HTMLElement> }) => {
  // Mobile menu open / closed state
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("q") ?? "";
  const { isAuthenticated } = useAuth();
  const navItems = getNavigation(isAuthenticated);

  const submitSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(
      location.pathname === paths.home ? location.search : "",
    );
    const value = new FormData(event.currentTarget).get("q");
    const trimmed = typeof value === "string" ? value.trim() : "";
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }
    void navigate({ pathname: paths.home, search: params.toString() });
    setIsOpen(false);
  };

  // Theme state - Dark by default
  // Read saved theme from localStorage on first render
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  // Apply theme to the whole page
  // data-theme is set on <html>, so token.css can change the whole page
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // Save theme so it stays after refresh
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header ref={headerRef} className="header">
      <div className="container header-inner">
        {/* Logo - Click to go Home, close mobile menu */}
        <Link to={paths.home} onClick={() => setIsOpen(false)} className="logo">
          <span className="logo-icon">
            <Clapperboard size={20} aria-hidden="true" />
          </span>
          <span>{headerContent.title}</span>
        </Link>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="header-search__label" htmlFor="movie-search">
            {headerContent.searchLabel}
          </label>
          <input
            id="movie-search"
            name="q"
            type="search"
            key={query}
            defaultValue={query}
            placeholder={headerContent.searchPlaceholder}
          />
          <button type="submit" aria-label={headerContent.searchButton}>
            <Search size={20} aria-hidden="true" />
          </button>
        </form>

        {/* Right side - Theme button, Navigation and Burger */}
        <div className="header-right">
          {/* Theme toggle button - Sun for dark mode, Moon for light mode */}
          <button
            className="theme-btn"
            aria-label="Toggle dark / light mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun size={20} aria-hidden="true" />
            ) : (
              <Moon size={20} aria-hidden="true" />
            )}
          </button>

          {/* Primary navigation - Links from navigation.ts */}
          <nav
            data-open={isOpen}
            className="nav"
            aria-label="Primary navigation"
          >
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                // Home is active only on exact "/" path
                end={to === paths.home}
                // Close mobile menu when a link is clicked
                onClick={() => setIsOpen(false)}
                // Red background when link is active
                className={({ isActive }) =>
                  isActive ? "nav-btn active" : "nav-btn"
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Burger menu button - Visible only on mobile */}
          {/* Opens / closes the mobile navigation */}
          <button
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

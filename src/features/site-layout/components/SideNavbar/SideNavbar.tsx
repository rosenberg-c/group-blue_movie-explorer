import {
  ChevronDown,
  ChevronUp,
  Gem,
  Heart,
  Play,
  Sparkles,
} from "lucide-react";
import { NavLink, useLocation, useSearchParams } from "react-router";
import { useState } from "react";
import { paths } from "../../../../routes";
import "./SideNavbar.css";

const allGenres = [
  { id: "28", name: "Action" },
  { id: "12", name: "Adventure" },
  { id: "16", name: "Animation" },
  { id: "35", name: "Comedy" },
  { id: "80", name: "Crime" },
  { id: "99", name: "Documentary" },
  { id: "18", name: "Drama" },
  { id: "10751", name: "Family" },
  { id: "14", name: "Fantasy" },
  { id: "36", name: "History" },
  { id: "27", name: "Horror" },
  { id: "10749", name: "Romance" },
  { id: "878", name: "Sci-Fi" },
  { id: "53", name: "Thriller" },
  { id: "10752", name: "War" },
];

export const SideNavbar = () => {
  const [searchParams] = useSearchParams();
  const currentGenre = searchParams.get("genre");
  const currentType = searchParams.get("type");
  const location = useLocation();

  // Show All -
  const [showAll, setShowAll] = useState(false);
  const visibleGenres = showAll ? allGenres : allGenres.slice(0, 5);

  const isPopularActive =
    location.pathname === paths.home && !currentGenre && !currentType;

  return (
    <aside className="sidebar">
      <div className="side-section">
        <h3>Discover</h3>
        <NavLink to={paths.home} className={isPopularActive ? "active" : ""}>
          <Gem size={18} aria-hidden="true" /> Popular
        </NavLink>
        <NavLink
          to={paths.upcoming}
          className={currentType === "upcoming" ? "active" : ""}
        >
          <Sparkles size={18} aria-hidden="true" /> Upcoming
        </NavLink>
        <NavLink
          to={paths.topRated}
          className={currentType === "top-rated" ? "active" : ""}
        >
          <Heart size={18} aria-hidden="true" /> Top Rated
        </NavLink>
      </div>

      <div className="side-section">
        <h3>Genres</h3>
        {visibleGenres.map((genre) => (
          <NavLink
            key={genre.id}
            to={`${paths.home}?genre=${genre.id}`}
            className={currentGenre === genre.id ? "active" : ""}
          >
            <Play size={18} aria-hidden="true" /> {genre.name}
          </NavLink>
        ))}

        <button
          className="show-all"
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "Show Less" : "Show All"}
          {showAll ? (
            <ChevronUp size={16} aria-hidden="true" />
          ) : (
            <ChevronDown size={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  );
};

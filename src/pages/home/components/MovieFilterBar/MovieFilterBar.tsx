import { movieFilterBarContent as content } from "./MovieFilterBar.content";
import { movieSort, type MovieSort } from "./movieSort";
import "./MovieFilterBar.css";

type MovieFilterBarProps = {
  years: string[];
  year: string | null;
  onYearChange: (year: string | null) => void;
  sort: MovieSort;
  onSortChange: (sort: MovieSort) => void;
};

export const MovieFilterBar = ({
  years,
  year,
  onYearChange,
  sort,
  onSortChange,
}: MovieFilterBarProps) => (
  <div className="movie-filter-bar">
    <label className="movie-filter-bar__field">
      <span>{content.year}</span>
      <select
        value={year ?? ""}
        onChange={(event) => onYearChange(event.target.value || null)}
      >
        <option value="">{content.allYears}</option>
        {years.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
    <label className="movie-filter-bar__field">
      <span>{content.sortBy}</span>
      <select
        value={sort}
        onChange={(event) => onSortChange(event.target.value as MovieSort)}
      >
        <option value={movieSort.none}>{content.none}</option>
        <option value={movieSort.popularityDescending}>
          {content.popularityHighToLow}
        </option>
        <option value={movieSort.popularityAscending}>
          {content.popularityLowToHigh}
        </option>
      </select>
    </label>
  </div>
);

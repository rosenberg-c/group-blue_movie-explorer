// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vite-plus/test";
import type { PopularMovie } from "../../../api/types";
import { AuthProvider } from "../../../features/auth/AuthProvider";
import { MovieCardGrid } from "./MovieCardGrid";

const movies: PopularMovie[] = [
  { id: 2, title: "Second", vote_average: 0 },
  { title: "No ID" },
  { id: 0, title: "First", original_language: "fr" },
];

afterEach(cleanup);

describe("MovieCardGrid", () => {
  it("renders the shared grid with valid cards in movie order", () => {
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <MovieCardGrid movies={movies} />
        </AuthProvider>
      </MemoryRouter>,
    );

    const grid = container.querySelector(".movie-card-grid");
    expect(grid).not.toBeNull();
    expect(
      Array.from(
        grid!.querySelectorAll(".movie-card h2"),
        (title) => title.textContent,
      ),
    ).toEqual(["Second", "First"]);
    expect(screen.queryByText("No ID")).toBeNull();
    expect(grid!.querySelectorAll(".movie-card")).toHaveLength(2);
    expect(grid!.textContent).toContain("fr");
    expect(grid!.textContent).toContain("0.0");
  });
});

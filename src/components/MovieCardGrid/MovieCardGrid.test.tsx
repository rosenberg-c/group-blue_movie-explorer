// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vite-plus/test";
import type { PopularMovie } from "../../api/types";
import { AuthProvider } from "../../features/auth/AuthProvider";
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

  it("shows the same formatted vote average on cards and in their open dialogs", () => {
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <MovieCardGrid
            movies={[
              { id: 1, title: "Zero", vote_average: 0 },
              { id: 2, title: "Missing" },
              { id: 3, title: "Rated", vote_average: 7.8 },
            ]}
          />
        </AuthProvider>
      </MemoryRouter>,
    );

    for (const [index, [title, expected]] of (
      [
        ["Zero", "0.0"],
        ["Missing", "Unrated"],
        ["Rated", "7.8"],
      ] as const
    ).entries()) {
      const card = screen.getByRole("button", {
        name: `Open details for ${title}`,
      });
      const dialog = container.querySelectorAll("dialog")[index];
      if (!dialog) throw new Error(`Missing dialog for ${title}`);
      Object.defineProperty(dialog, "showModal", {
        configurable: true,
        value: () => dialog.setAttribute("open", ""),
      });

      const voteText = (element: HTMLElement) =>
        within(element)
          .getByText("Vote average")
          .parentElement?.querySelector("dd")?.textContent;
      expect(voteText(card)).toBe(expected);
      fireEvent.click(card);
      expect(dialog.open).toBe(true);
      expect(voteText(dialog)).toBe(expected);
      dialog.removeAttribute("open");
    }
  });
});

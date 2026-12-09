// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { getPopular } from "../../api/api";
import { Home } from "./Home";
import { mockMovies } from "./mockMovies";

vi.mock("../../api/api", () => ({ getPopular: vi.fn() }));

afterEach(cleanup);

describe("Home", () => {
  it("renders the API-shaped mock movies through the card converter", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);

    const { container } = render(<Home />);
    expect(screen.getByText("Loading popular movies...")).toBeTruthy();
    await screen.findByText("The Grand Voyage");

    expect(getPopular).toHaveBeenCalledOnce();
    expect(container.querySelectorAll(".movie-card")).toHaveLength(
      mockMovies.length,
    );
    expect(container.textContent).toContain(
      "A Very Long Movie Title That Keeps Going Beyond the Card Width",
    );
    expect(container.textContent).toContain("English");
    expect(container.textContent).toContain("Unrated");
    expect(screen.getAllByText("Poster unavailable")).toHaveLength(
      mockMovies.length,
    );
  });
});

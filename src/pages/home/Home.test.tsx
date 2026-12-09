import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { Home } from "./Home";
import { mockMovies } from "./mockMovies";

describe("Home", () => {
  it("renders the API-shaped mock movies through the card converter", () => {
    const html = renderToStaticMarkup(<Home />);

    expect((html.match(/class="movie-card"/g) ?? []).length).toBe(
      mockMovies.length,
    );
    expect(html).toContain("The Grand Voyage");
    expect(html).toContain(
      "A Very Long Movie Title That Keeps Going Beyond the Card Width",
    );
    expect(html).toContain("English");
    expect(html).toContain("Unrated");
    expect((html.match(/Poster unavailable/g) ?? []).length).toBe(
      mockMovies.length,
    );
  });
});

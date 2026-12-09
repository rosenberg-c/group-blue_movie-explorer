// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";
import { MemoryRouter, useLocation } from "react-router";
import { SiteHeader } from "./SiteHeader";

afterEach(cleanup);

const Location = () => {
  const location = useLocation();
  return (
    <output data-testid="location">
      {location.pathname + location.search}
    </output>
  );
};

const renderHeader = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <SiteHeader />
      <Location />
    </MemoryRouter>,
  );

describe("SiteHeader search", () => {
  it("submits a trimmed query with Enter while preserving home URL parameters", () => {
    renderHeader("/?sort=recent");
    fireEvent.change(screen.getByRole("searchbox", { name: "Search movies" }), {
      target: { value: "  alien & robot  " },
    });
    fireEvent.submit(screen.getByRole("search"));
    expect(screen.getByTestId("location").textContent).toBe(
      "/?sort=recent&q=alien+%26+robot",
    );
  });

  it("uses the search button and blank submission restores popular", () => {
    renderHeader("/?q=alien&sort=recent");
    const input = screen.getByRole("searchbox", { name: "Search movies" });
    fireEvent.change(input, { target: { value: "  " } });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(screen.getByTestId("location").textContent).toBe("/?sort=recent");
  });
});

// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vite-plus/test";
import { MemoryRouter, useLocation } from "react-router";
import { AuthProvider } from "../../../auth/AuthProvider";
import { SiteHeader } from "./SiteHeader";

afterEach(cleanup);

beforeEach(() => {
  localStorage.clear();
});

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
      <AuthProvider>
        <SiteHeader />
        <Location />
      </AuthProvider>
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

describe("SiteHeader navigation", () => {
  it("hides Favorites and Watch Later for anonymous users", () => {
    renderHeader("/");

    expect(screen.getByRole("link", { name: "Auth" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Favorites" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Watch Later" })).toBeNull();
  });

  it("shows Account, Favorites and Watch Later when signed in", () => {
    localStorage.setItem(
      "movie-explorer:session",
      JSON.stringify({ name: "Ada", email: "ada@example.com" }),
    );

    renderHeader("/");

    expect(screen.getByRole("link", { name: "My Account" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Favorites" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Watch Later" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Auth" })).toBeNull();
  });
});

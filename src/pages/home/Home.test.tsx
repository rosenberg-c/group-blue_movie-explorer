// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { getPopular, searchMovies } from "../../api/api";
import { AuthProvider } from "../../features/auth/AuthProvider";
import { Auth } from "../auth/Auth";
import { Home } from "./Home";
import { mockMovies } from "./Home.test.mockMovies";

vi.mock("../../api/api", () => ({
  getPopular: vi.fn(),
  searchMovies: vi.fn(),
}));

const renderHome = (url = "/") =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </MemoryRouter>,
  );

const renderHomeWithAuth = () =>
  render(
    <MemoryRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );

const openMovieDetails = (container: HTMLElement) => {
  const dialog = container.querySelector("dialog");
  if (!dialog) throw new Error("Movie details dialog was not rendered");
  Object.defineProperty(dialog, "showModal", {
    configurable: true,
    value: () => dialog.setAttribute("open", ""),
  });

  screen
    .getByRole("button", {
      name: "Open details for The Grand Voyage",
    })
    .click();
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("Home", () => {
  it("renders the API-shaped mock movies through the card converter", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);

    const { container } = renderHome();
    expect(screen.getByText("Loading popular movies...")).toBeTruthy();
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });

    expect(getPopular).toHaveBeenCalledOnce();
    expect(container.querySelectorAll(".movie-card")).toHaveLength(
      mockMovies.length,
    );
    expect(container.textContent).toContain(
      "A Very Long Movie Title That Keeps Going Beyond the Card Width",
    );
    expect(container.textContent).toContain("English");
    expect(container.textContent).toContain("Unrated");
    expect(container.querySelectorAll(".movie-card__poster span")).toHaveLength(
      mockMovies.length,
    );
  });

  it.each(["Favourite", "Watch later"])(
    "%s prompts a logged-out user to authenticate before navigating",
    async (action) => {
      vi.mocked(getPopular).mockResolvedValue(mockMovies);
      const { container } = renderHomeWithAuth();
      await screen.findByRole("button", {
        name: "Open details for The Grand Voyage",
      });

      openMovieDetails(container);
      act(() => {
        screen.getByRole("button", { name: action }).click();
      });

      expect(screen.getByRole("status").textContent).toContain(
        "you need to be logged in",
      );
      act(() => {
        screen.getByRole("button", { name: "Sign in" }).click();
      });
      await screen.findByRole("heading", { name: "Sign in" });
    },
  );

  it("opens the create-account tab when selected in the sign-in prompt", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);
    const { container } = renderHomeWithAuth();
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });

    openMovieDetails(container);
    act(() => {
      screen.getByRole("button", { name: "Favourite" }).click();
    });
    act(() => {
      screen.getByRole("button", { name: "Create account" }).click();
    });

    await screen.findByRole("heading", { name: "Create account" });
    expect(screen.getByPlaceholderText("Your name")).toBeTruthy();
  });

  it("searches the first page for the URL query and shows a distinct empty state", async () => {
    vi.mocked(searchMovies).mockResolvedValue([]);
    renderHome("/?q=%20alien%20");

    expect(screen.getByText("Searching movies...")).toBeTruthy();
    await screen.findByText("No movies found for your search.");
    expect(searchMovies).toHaveBeenCalledWith("alien");
    expect(getPopular).not.toHaveBeenCalled();
  });

  it("uses popular movies for a whitespace-only URL query", async () => {
    vi.mocked(getPopular).mockResolvedValue([]);
    renderHome("/?q=%20%20");

    expect(screen.getByText("Loading popular movies...")).toBeTruthy();
    await screen.findByText("No movies available.");
    expect(getPopular).toHaveBeenCalledOnce();
    expect(searchMovies).not.toHaveBeenCalled();
  });

  it("renders search results with the existing card mapper", async () => {
    vi.mocked(searchMovies).mockResolvedValue(mockMovies);
    const { container } = renderHome("/?q=voyage");
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });
    expect(container.querySelectorAll(".movie-card")).toHaveLength(
      mockMovies.length,
    );
  });

  it("shows request errors instead of stale results", async () => {
    vi.mocked(searchMovies).mockRejectedValue(new Error("Search failed"));
    renderHome("/?q=voyage");
    await screen.findByText("Error: Search failed");
  });

  it("clears old results while searching and shows the new request error", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);
    let rejectSearch!: (error: Error) => void;
    vi.mocked(searchMovies).mockImplementation(
      () =>
        new Promise((_, reject) => {
          rejectSearch = reject;
        }),
    );

    const Switch = () => {
      const navigate = useNavigate();
      return <button onClick={() => navigate("/?q=alien")}>Search</button>;
    };
    render(
      <MemoryRouter>
        <Switch />
        <Home />
      </MemoryRouter>,
    );
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });
    screen.getByRole("button", { name: "Search" }).click();
    await screen.findByText("Searching movies...");
    expect(
      screen.queryByRole("button", {
        name: "Open details for The Grand Voyage",
      }),
    ).toBeNull();
    await act(async () => {
      rejectSearch(new Error("Search failed"));
    });
    expect(screen.getByRole("alert").textContent).toContain(
      "Error: Search failed",
    );
  });

  it("ignores a stale search response when returning to popular movies", async () => {
    let resolveSearch!: (movies: typeof mockMovies) => void;
    vi.mocked(searchMovies).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSearch = resolve;
        }),
    );
    vi.mocked(getPopular).mockResolvedValue([]);

    const Switch = () => {
      const navigate = useNavigate();
      return <button onClick={() => navigate("/")}>Popular</button>;
    };
    render(
      <MemoryRouter initialEntries={["/?q=alien"]}>
        <Switch />
        <Home />
      </MemoryRouter>,
    );
    expect(searchMovies).toHaveBeenCalledWith("alien");
    screen.getByRole("button", { name: "Popular" }).click();
    await screen.findByText("No movies available.");
    await act(async () => {
      resolveSearch(mockMovies);
    });
    expect(
      screen.queryByRole("button", {
        name: "Open details for The Grand Voyage",
      }),
    ).toBeNull();
  });

  it("ignores a response after the page unmounts", async () => {
    let resolveSearch!: (movies: typeof mockMovies) => void;
    vi.mocked(searchMovies).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSearch = resolve;
        }),
    );
    const { unmount } = renderHome("/?q=alien");
    expect(screen.getByText("Searching movies...")).toBeTruthy();

    unmount();
    await act(async () => {
      resolveSearch(mockMovies);
    });
    expect(
      screen.queryByRole("button", {
        name: "Open details for The Grand Voyage",
      }),
    ).toBeNull();
  });
});

// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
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
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </AuthProvider>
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

      expect(
        screen.getByRole("region", { name: "Sign in required" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("group", { name: "Authentication options" }),
      ).toBeTruthy();
      expect(screen.getByRole("status").textContent).toBe(
        `To save this movie to ${action === "Favourite" ? "your favourites" : "your watch later list"}, you need to be logged in.`,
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

  it("filters popular movies by URL genre and excludes missing genres", async () => {
    vi.mocked(getPopular).mockResolvedValue([
      { id: 1, title: "Action", genre_ids: [28, 12] },
      { id: 2, title: "Drama", genre_ids: [18] },
      { id: 3, title: "No genres" },
    ]);
    const { container } = renderHome("/?genre=28");
    await screen.findByRole("button", { name: "Open details for Action" });
    expect(container.querySelectorAll(".movie-card")).toHaveLength(1);
    expect(screen.queryByText("Drama")).toBeNull();
    expect(screen.queryByText("No genres")).toBeNull();
  });

  it("filters fetched popular movies by available release years", async () => {
    vi.mocked(getPopular).mockResolvedValue([
      ...mockMovies,
      { id: 7, title: "Undated", release_date: "" },
    ]);
    const { container } = renderHome();
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });
    const year = screen.getByRole("combobox", {
      name: "Year",
    }) as HTMLSelectElement;
    expect(Array.from(year.options, (option) => option.textContent)).toEqual([
      "All years",
      "2026",
      "2025",
      "2024",
      "2023",
      "2022",
      "2021",
    ]);
    fireEvent.change(year, { target: { value: "2024" } });
    expect(year.value).toBe("2024");
    expect(container.querySelectorAll(".movie-card")).toHaveLength(1);
    expect(screen.queryByText("Undated")).toBeNull();
    expect(
      screen.getByRole("button", { name: "Open details for The Grand Voyage" }),
    ).toBeTruthy();
    fireEvent.change(year, { target: { value: "" } });
    expect(container.querySelectorAll(".movie-card")).toHaveLength(7);
  });

  it("sorts search results stably with missing popularity last in both directions", async () => {
    const movies = [
      { id: 1, title: "First tie", popularity: 12 },
      { id: 2, title: "Missing" },
      { id: 3, title: "Second tie", popularity: 12 },
      { id: 4, title: "Low", popularity: 2 },
    ];
    vi.mocked(searchMovies).mockResolvedValue(movies);
    const { container } = renderHome("/?q=space");
    await screen.findByRole("button", { name: "Open details for First tie" });
    const sort = screen.getByRole("combobox", { name: "Sort by" });
    const titles = () =>
      Array.from(
        container.querySelectorAll(".movie-card h2"),
        (item) => item.textContent,
      );
    expect(titles()).toEqual(["First tie", "Missing", "Second tie", "Low"]);
    fireEvent.change(sort, { target: { value: "popularity-descending" } });
    expect(titles()).toEqual(["First tie", "Second tie", "Low", "Missing"]);
    fireEvent.change(sort, { target: { value: "popularity-ascending" } });
    expect(titles()).toEqual(["Low", "First tie", "Second tie", "Missing"]);
    fireEvent.change(sort, { target: { value: "none" } });
    expect(titles()).toEqual(["First tie", "Missing", "Second tie", "Low"]);
    expect(searchMovies).toHaveBeenCalledWith("space");
  });

  it("resets an unavailable year when a new search result set arrives", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);
    vi.mocked(searchMovies).mockResolvedValue([
      { id: 9, title: "New result", release_date: "2023-02-01" },
    ]);
    const Switch = () => {
      const navigate = useNavigate();
      return <button onClick={() => navigate("/?q=new")}>New search</button>;
    };
    render(
      <MemoryRouter>
        <AuthProvider>
          <Switch />
          <Home />
        </AuthProvider>
      </MemoryRouter>,
    );
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Year" }), {
      target: { value: "2024" },
    });
    fireEvent.click(screen.getByRole("button", { name: "New search" }));
    await screen.findByRole("button", { name: "Open details for New result" });
    expect(
      (screen.getByRole("combobox", { name: "Year" }) as HTMLSelectElement)
        .value,
    ).toBe("");
    expect(screen.queryByText("The Grand Voyage")).toBeNull();
  });

  it("keeps a selected year when the new fetched results still contain it", async () => {
    vi.mocked(getPopular).mockResolvedValue(mockMovies);
    vi.mocked(searchMovies).mockResolvedValue([
      { id: 8, title: "Matching result", release_date: "2024-01-01" },
      { id: 9, title: "Other result", release_date: "2023-01-01" },
    ]);
    const Switch = () => {
      const navigate = useNavigate();
      return <button onClick={() => navigate("/?q=new")}>New search</button>;
    };
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <Switch />
          <Home />
        </AuthProvider>
      </MemoryRouter>,
    );
    await screen.findByRole("button", {
      name: "Open details for The Grand Voyage",
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Year" }), {
      target: { value: "2024" },
    });
    fireEvent.click(screen.getByRole("button", { name: "New search" }));
    await screen.findByRole("button", {
      name: "Open details for Matching result",
    });
    expect(
      (screen.getByRole("combobox", { name: "Year" }) as HTMLSelectElement)
        .value,
    ).toBe("2024");
    expect(container.querySelectorAll(".movie-card")).toHaveLength(1);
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
        <AuthProvider>
          <Switch />
          <Home />
        </AuthProvider>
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
        <AuthProvider>
          <Switch />
          <Home />
        </AuthProvider>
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

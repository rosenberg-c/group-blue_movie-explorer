// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { getPopular } from "../../api/api";
import { AuthProvider } from "../../features/auth/AuthProvider";
import { Auth } from "../auth/Auth";
import { Account } from "./Account";

vi.mock("../../api/api", () => ({ getPopular: vi.fn() }));

beforeEach(() => {
  localStorage.clear();
  vi.mocked(getPopular).mockResolvedValue([]);
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const renderAccountFlow = (initialPath: string) =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );

describe("Account sign-out", () => {
  it("clears the session and returns to the sign-in form", async () => {
    localStorage.setItem(
      "movie-explorer:session",
      JSON.stringify({ name: "Ada", email: "ada@example.com" }),
    );
    renderAccountFlow("/account");

    expect(screen.getByRole("heading", { name: "Welcome, Ada!" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(
      await screen.findByRole("heading", { name: "Sign in" }),
    ).toBeTruthy();
    expect(screen.getByLabelText("Email")).toBeTruthy();
    expect(localStorage.getItem("movie-explorer:session")).toBeNull();
  });

  it("shows a clean sign-in form after registering and signing out", async () => {
    renderAccountFlow("/auth");

    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Ada" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "secret123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "secret123" },
    });
    const submit = screen
      .getAllByRole("button", { name: "Create account" })
      .find((button) => button.getAttribute("type") === "submit");
    if (!submit) throw new Error("Create account submit button not found");
    fireEvent.click(submit);

    expect(
      await screen.findByRole("heading", { name: "Welcome, Ada!" }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(
      await screen.findByRole("heading", { name: "Sign in" }),
    ).toBeTruthy();
    expect(screen.queryByLabelText("Name")).toBeNull();
    expect((screen.getByLabelText("Email") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Password") as HTMLInputElement).value).toBe(
      "",
    );
    expect(localStorage.getItem("movie-explorer:session")).toBeNull();
  });
});

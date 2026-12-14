// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vite-plus/test";
import { MemoryRouter, Route, Routes } from "react-router";
import { AuthProvider } from "../../features/auth/AuthProvider";
import { Auth } from "./Auth";

afterEach(cleanup);

beforeEach(() => {
  localStorage.clear();
});

const fill = (label: string, value: string) => {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
};

const submit = (name: string) => {
  const button = screen
    .getAllByRole("button", { name })
    .find((element) => element.getAttribute("type") === "submit");
  if (!button) {
    throw new Error(`Submit button "${name}" not found`);
  }
  fireEvent.click(button);
};

const renderAuth = () =>
  render(
    <MemoryRouter initialEntries={["/auth"]}>
      <AuthProvider>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/account" element={<div>Account page</div>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );

describe("Auth", () => {
  it("renders the sign-in form by default", () => {
    renderAuth();

    expect(
      screen.getByRole("heading", { name: "Welcome to Movie Explorer" }),
    ).toBeTruthy();
    expect(screen.getByLabelText("Email")).toBeTruthy();
    expect(screen.getByLabelText("Password")).toBeTruthy();
    expect(screen.queryByLabelText("Name")).toBeNull();
    expect(screen.queryByLabelText("Confirm password")).toBeNull();
  });

  it("registers a new account and redirects to the account page", async () => {
    renderAuth();

    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    fill("Name", "Ada");
    fill("Email", "ada@example.com");
    fill("Password", "secret123");
    fill("Confirm password", "secret123");
    submit("Create account");

    expect(await screen.findByText("Account page")).toBeTruthy();
  });

  it("signs in an existing user and redirects to the account page", async () => {
    localStorage.setItem(
      "movie-explorer:users",
      JSON.stringify([
        { name: "Ada", email: "ada@example.com", password: "secret123" },
      ]),
    );

    renderAuth();

    fill("Email", "ada@example.com");
    fill("Password", "secret123");
    submit("Sign in");

    expect(await screen.findByText("Account page")).toBeTruthy();
  });

  it("redirects to the account page when already signed in", async () => {
    localStorage.setItem(
      "movie-explorer:session",
      JSON.stringify({ name: "Ada", email: "ada@example.com" }),
    );

    renderAuth();

    expect(await screen.findByText("Account page")).toBeTruthy();
  });

  it("shows an error when signing in with an unknown email", () => {
    renderAuth();

    fill("Email", "nobody@example.com");
    fill("Password", "secret123");
    submit("Sign in");

    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe(
      "No account found with this email. Please create an account first.",
    );
    expect(alert.classList.contains("auth-message--error")).toBe(true);
  });

  it("shows an error when the password is wrong", () => {
    localStorage.setItem(
      "movie-explorer:users",
      JSON.stringify([
        { name: "Ada", email: "ada@example.com", password: "secret123" },
      ]),
    );

    renderAuth();

    fill("Email", "ada@example.com");
    fill("Password", "wrong-password");
    submit("Sign in");

    expect(
      screen.getByText("Incorrect password. Please try again."),
    ).toBeTruthy();
  });

  it("shows an error when registering with an existing email", () => {
    localStorage.setItem(
      "movie-explorer:users",
      JSON.stringify([
        { name: "Ada", email: "ada@example.com", password: "secret123" },
      ]),
    );

    renderAuth();
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    fill("Name", "Other");
    fill("Email", "ada@example.com");
    fill("Password", "secret456");
    fill("Confirm password", "secret456");
    submit("Create account");

    expect(
      screen.getByText(
        "This email is already registered. Please sign in instead.",
      ),
    ).toBeTruthy();
  });

  it("shows an error when passwords do not match on sign up", () => {
    renderAuth();
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    fill("Name", "Ada");
    fill("Email", "ada@example.com");
    fill("Password", "secret123");
    fill("Confirm password", "different");
    submit("Create account");

    expect(screen.getByText("Passwords do not match.")).toBeTruthy();
  });

  it("opens the create-account form when requested in the URL", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/auth?mode=signup"]}>
        <AuthProvider>
          <Auth />
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(html).toContain("Create account");
    expect(html).toContain('placeholder="Your name"');
  });

  it("shows an error when the name contains numbers or symbols", () => {
    renderAuth();
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    fill("Name", "Ada123");
    fill("Email", "ada@example.com");
    fill("Password", "secret123");
    fill("Confirm password", "secret123");
    submit("Create account");

    expect(
      screen.getByText("Name can only contain letters and spaces."),
    ).toBeTruthy();
  });
});

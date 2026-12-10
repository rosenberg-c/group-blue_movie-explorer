import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vite-plus/test";
import { Auth } from "./Auth";

describe("Auth", () => {
  it("renders the sign-in form by default", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/auth"]}>
        <Auth />
      </MemoryRouter>,
    );

    expect(html).toContain("Welcome to Movie Explorer");
    expect(html).toContain('class="auth-tabs"');
    expect(html).toContain('placeholder="you@example.com"');
    expect(html).toContain('placeholder="Your password"');
    // Sign-up-only fields should not render in the initial (sign in) state
    expect(html).not.toContain('placeholder="Your name"');
    expect(html).not.toContain('placeholder="Repeat your password"');
  });

  it("opens the create-account form when requested in the URL", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/auth?mode=signup"]}>
        <Auth />
      </MemoryRouter>,
    );

    expect(html).toContain("Create account");
    expect(html).toContain('placeholder="Your name"');
  });
});

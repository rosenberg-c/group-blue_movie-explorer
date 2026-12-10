import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { Auth } from "./Auth";

describe("Auth", () => {
  it("renders the sign-in form by default", () => {
    const html = renderToStaticMarkup(<Auth />);

    expect(html).toContain("Welcome to Movie Explorer");
    expect(html).toContain('class="auth-tabs"');
    expect(html).toContain('placeholder="you@example.com"');
    expect(html).toContain('placeholder="Your password"');
    // Sign-up-only fields should not render in the initial (sign in) state
    expect(html).not.toContain('placeholder="Your name"');
    expect(html).not.toContain('placeholder="Repeat your password"');
  });
});

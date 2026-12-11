// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { MemoryRouter } from "react-router";
import { AuthProvider } from "../../../auth/AuthProvider";
import { SiteFooter } from "./SiteFooter";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("SiteFooter back to top", () => {
  it.each([
    [false, "content column"],
    [true, "scroll pane"],
  ])("scrolls the %s viewport's %s smoothly", (mobile) => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: mobile })),
    );
    const paneScroll = vi.fn();
    const contentScroll = vi.fn();
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <div className="site-scroll-pane">
            <div className="site-content-col">
              <SiteFooter />
            </div>
          </div>
        </AuthProvider>
      </MemoryRouter>,
    );
    const pane = container.querySelector(".site-scroll-pane") as HTMLDivElement;
    const content = container.querySelector(
      ".site-content-col",
    ) as HTMLDivElement;
    pane.scrollTo = paneScroll;
    content.scrollTo = contentScroll;

    fireEvent.click(screen.getByRole("button", { name: /Top/ }));

    expect(mobile ? paneScroll : contentScroll).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
    expect(mobile ? contentScroll : paneScroll).not.toHaveBeenCalled();
  });
});

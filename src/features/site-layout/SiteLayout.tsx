// React hooks
import { useLayoutEffect, useRef } from "react";
// Router hooks and components
import {
  NavigationType,
  Outlet,
  useLocation,
  useNavigationType,
} from "react-router";
// Header component - Top bar
import { SiteHeader } from "./components/SiteHeader/SiteHeader";
// Footer component - Bottom bar
import { SiteFooter } from "./components/SiteFooter/SiteFooter";

// SiteLayout - Wraps all pages with Header + Footer
export const SiteLayout = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const shellRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<string, number>());

  // Save scroll position when leaving a page
  useLayoutEffect(() => {
    const pane = scrollRef.current;
    if (!pane) {
      return;
    }
    const key = location.key;
    const capture = () => {
      positions.current.set(key, pane.scrollTop);
    };
    pane.addEventListener("scroll", capture);
    return () => {
      // Save the departing route synchronously: scroll events may not fire
      // before navigation resets scrollTop.
      capture();
      pane.removeEventListener("scroll", capture);
    };
  }, [location.key]);

  // Restore scroll position when going back, or scroll to top on new page
  useLayoutEffect(() => {
    const pane = scrollRef.current;
    if (!pane) {
      return;
    }
    pane.scrollTop =
      navigationType === NavigationType.Pop
        ? (positions.current.get(location.key) ?? 0)
        : 0;
  }, [location.key, navigationType]);

  // Measure header height for CSS variables
  useLayoutEffect(() => {
    const header = headerRef.current;
    const shell = shellRef.current;
    if (!header || !shell) {
      return;
    }

    const updateDimensions = () => {
      shell.style.setProperty(
        "--site-header-height",
        `${header.getBoundingClientRect().height}px`,
      );
      shell.style.setProperty(
        "--skyline-width",
        `${shell.getBoundingClientRect().width}px`,
      );
    };
    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(header);
    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={shellRef} className="site-shell">
      {/* Header - Always visible on top */}
      <SiteHeader headerRef={headerRef} />

      {/* Scrollable area - Main content + Footer scroll together */}
      <div ref={scrollRef} className="site-scroll-pane">
        {/* Main content - Changes per page */}
        <main id="main-content" className="site-main" tabIndex={-1}>
          <div className="container">
            <Outlet />
          </div>
        </main>

        {/* Footer - Inside scroll pane, after main, so it shows at the bottom */}
        <SiteFooter />
      </div>
    </div>
  );
};

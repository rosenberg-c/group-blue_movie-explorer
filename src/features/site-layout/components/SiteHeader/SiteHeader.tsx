import { useEffect, useRef, useState, type Ref } from "react";
import { Link, NavLink } from "react-router";
import { navigation } from "../../content/navigation";
import { paths } from "../../../../routes";
import "./SiteHeader.css";
import { headerContent } from "./Header.content";

export const SiteHeader = ({ headerRef }: { headerRef?: Ref<HTMLElement> }) => {
  const [isOpen, setIsOpen] = useState(false);
  const focusedTheme = useRef<"mobile" | "desktop" | null>(null);
  const mobileTheme = useRef<HTMLSpanElement>(null);
  const desktopTheme = useRef<HTMLSpanElement>(null);
  const breakpoint = useRef<MediaQueryList | null>(null);

  const focusVisibleTheme = (mobile: boolean) => {
    const visible = mobile ? "mobile" : "desktop";
    if (focusedTheme.current !== null && focusedTheme.current !== visible) {
      (mobile ? mobileTheme : desktopTheme).current
        ?.querySelector("select")
        ?.focus();
    }
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 42rem)");
    breakpoint.current = media;
    const onChange = (event: MediaQueryListEvent) =>
      focusVisibleTheme(event.matches);
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
      breakpoint.current = null;
    };
  }, []);

  return (
    <header ref={headerRef} className={`header`}>
      <div className={`container`}>
        <Link to={paths.home} onClick={() => setIsOpen(false)}>
          {headerContent.title}
        </Link>
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          data-open={isOpen}
        >
          {navigation.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === paths.home}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => (isActive ? `active` : `link`)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

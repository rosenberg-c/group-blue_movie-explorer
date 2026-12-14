import { useState } from "react";
import { ArrowUp, Clapperboard, Heart } from "lucide-react";
// Router components for navigation
import { Link, NavLink } from "react-router";
// Navigation links - depend on whether the user is signed in
import { getNavigation } from "../../content/navigation";
// App routes
import { paths } from "../../../../routes";
// Footer texts
import { footerContent } from "./Footer.content";
// Footer styles
import "./SiteFooter.css";
import { useAuth } from "../../../auth/authContext";
import ContactUs from "../ContactUs/ContactUs";

// SiteFooter - Two rows: Top row links, Bottom row copyright + Top
export const SiteFooter = () => {
  const { isAuthenticated } = useAuth();
  const [showContact, setShowContact] = useState(false);

  // Scroll back to the top of the page
  const scrollToTop = () => {
    const pane = document.querySelector(
      window.matchMedia("(max-width: 42rem)").matches
        ? ".site-scroll-pane"
        : ".site-content-col",
    );
    if (pane) {
      pane.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* ROW 1 - Logo + Links + Contact */}
        <div className="footer-top">
          {/* Logo - Movie black/white, Explorer red */}
          <Link to={paths.home} className="footer-logo">
            <span className="footer-logo-icon">
              <Clapperboard size={16} aria-hidden="true" />
            </span>
            <span className="movie">Movie</span>
            <span className="explorer">Explorer</span>
          </Link>

          {/* Footer navigation */}
          <nav aria-label="Footer navigation" className="footer-nav">
            {getNavigation(isAuthenticated).map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === paths.home}
                className={({ isActive }) => (isActive ? "active" : "link")}
              >
                {label}
              </NavLink>
            ))}

            <button
              type="button"
              className="link"
              onClick={() => setShowContact(true)}
            >
              Contact Us
            </button>
          </nav>
        </div>

        {/* ROW 2 - Copyright + Top - Centered */}
        <div className="footer-bottom">
          <p className="footer-note">
            {footerContent.noteBeforeHeart}
            <Heart size={16} role="img" aria-label={footerContent.heartLabel} />
            {footerContent.noteAfterHeart}
          </p>
          <button onClick={scrollToTop} className="top-btn" type="button">
            <ArrowUp size={16} aria-hidden="true" /> Top
          </button>
        </div>
      </div>

      {showContact && <ContactUs onClose={() => setShowContact(false)} />}
    </footer>
  );
};

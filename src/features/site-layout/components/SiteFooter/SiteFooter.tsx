import { Link, NavLink } from "react-router";
import { useState } from "react";
import { getNavigation } from "../../content/navigation";
import { paths } from "../../../../routes";

import "./SiteFooter.css";
import { useAuth } from "../../../auth/authContext";

export const SiteFooter = () => {
  const { isAuthenticated } = useAuth();

  // Added: Contact Us popup state
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSent, setIsSent] = useState(false);

  // Added: Contact Us popup logic
  const closePopup = () => {
    setIsContactOpen(false);
    setIsSent(false);
    setName("");
    setEmail("");
    setMessage("");
    setEmailError("");
  };

  const handleSend = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    if (!name.trim() || !message.trim()) {
      return;
    }

    setEmailError("");
    console.log({ name, email, message });
    setIsSent(true);
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <Link to={paths.home} className="footer-logo">
            <span className="footer-logo-icon">🎬</span>
            <span className="movie">Movie</span>
            <span className="explorer">Explorer</span>
          </Link>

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
            {/* Added: Contact Us button */}
            <button
              type="button"
              className="link contact-link"
              onClick={() => setIsContactOpen(true)}
            >
              Contact Us
            </button>
          </nav>
        </div>
      </div>

      {/* Added: Contact Us popup */}
      {isContactOpen && (
        <div className="contact-overlay" onClick={closePopup}>
          <div className="contact-popup" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="contact-close"
              onClick={closePopup}
            >
              ✕
            </button>

            {isSent ? (
              <div className="contact-success">
                <div className="contact-success-icon">✅</div>
                <h3>Thank you!</h3>
                <p>
                  Thank you for contacting us! We will contact you as soon as
                  possible.
                </p>
                <button
                  type="button"
                  className="contact-send-btn"
                  onClick={closePopup}
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="contact-title">Contact Us</h3>
                <p className="contact-subtitle">We'd love to hear from you!</p>

                <form onSubmit={handleSend} noValidate>
                  <label className="contact-label">
                    Name
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="contact-input"
                    />
                  </label>

                  <label className="contact-label">
                    Email
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError("");
                      }}
                      placeholder="you@example.com"
                      required
                      className={`contact-input ${emailError ? "input-error" : ""}`}
                    />
                  </label>
                  {emailError && <p className="contact-error">{emailError}</p>}

                  <label className="contact-label">
                    Message
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      required
                      rows={4}
                      className="contact-input contact-textarea"
                    />
                  </label>

                  <button type="submit" className="contact-send-btn">
                    Send
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};

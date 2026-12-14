import { useState } from "react";
import "./ContactUs.css";
import { useAuth } from "../../../auth/authContext";

type Props = {
  onClose: () => void;
};

export default function ContactUs({ onClose }: Props) {
  const { isAuthenticated, session } = useAuth();
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const userName =
    session?.name || session?.email?.split("@")[0] || "Movie Fan";
  const userEmail = session?.email || "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  // Success view - instead of ugly alert
  if (isSent) {
    return (
      <div className="contact-overlay" onClick={onClose}>
        <div
          className="contact-popup success-popup"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="contact-close" onClick={onClose}>
            ✕
          </button>
          <div className="success-icon">✓</div>
          <h2>Thank You!</h2>
          <p>Your message has been sent. We will get back to you soon.</p>
          <button className="contact-send" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-overlay" onClick={onClose}>
      <div className="contact-popup" onClick={(e) => e.stopPropagation()}>
        <button className="contact-close" onClick={onClose}>
          ✕
        </button>

        <h2>Contact Us</h2>
        <p className="contact-subtitle">
          Have a question or an issue? Send us a message!
        </p>

        {/* If signed in - show who you are, no need to type */}
        {isAuthenticated ? (
          <div className="contact-user-box">
            <span className="contact-user-avatar">
              {userName ? userName[0].toUpperCase() : "U"}
            </span>
            <div>
              <strong>{userName || "Movie Fan"}</strong>
              <span>{userEmail}</span>
            </div>
          </div>
        ) : (
          <>
            <label>Name</label>
            <input type="text" placeholder="Your name" required />

            <label>Email</label>
            <input type="email" placeholder="Your email" required />
          </>
        )}

        <form onSubmit={handleSubmit}>
          <label>Message</label>
          <textarea
            placeholder="Write your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit" className="contact-send">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

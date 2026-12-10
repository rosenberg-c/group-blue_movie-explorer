import { useState, type SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import "./Auth.css";
import { authContent } from "./Auth.content";

type AuthMode = "signin" | "signup";

export const Auth = () => {
  const [searchParams] = useSearchParams();
  const initialMode: AuthMode =
    searchParams.get("mode") === "signup" ? "signup" : "signin";
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const switchMode = (next: AuthMode) => {
    if (next === mode) {
      return;
    }
    setMode(next);
    setMessage(null);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      mode === "signin"
        ? authContent.success.signIn(email)
        : authContent.success.signUp(name),
    );
  };

  const isSignIn = mode === "signin";

  return (
    <div className="auth-page">
      <section className="auth-hero" aria-labelledby="auth-title">
        <h1 id="auth-title">{authContent.hero.title}</h1>
        <p>{authContent.hero.description}</p>
      </section>

      <section className="auth-card" aria-labelledby="auth-form-title">
        <h2 id="auth-form-title" className="auth-card__title">
          {isSignIn ? authContent.tabs.signIn : authContent.tabs.signUp}
        </h2>

        <div
          className="auth-tabs"
          role="group"
          aria-label={authContent.tabsLabel}
        >
          <button
            type="button"
            className="auth-tab"
            aria-pressed={isSignIn}
            onClick={() => switchMode("signin")}
          >
            {authContent.tabs.signIn}
          </button>
          <button
            type="button"
            className="auth-tab"
            aria-pressed={!isSignIn}
            onClick={() => switchMode("signup")}
          >
            {authContent.tabs.signUp}
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isSignIn && (
            <label className="auth-field">
              <span>{authContent.form.nameLabel}</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={authContent.form.namePlaceholder}
                required
              />
            </label>
          )}

          <label className="auth-field">
            <span>{authContent.form.emailLabel}</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={authContent.form.emailPlaceholder}
              required
            />
          </label>

          <label className="auth-field">
            <span>{authContent.form.passwordLabel}</span>
            <input
              type="password"
              name="password"
              autoComplete={isSignIn ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={authContent.form.passwordPlaceholder}
              minLength={6}
              required
            />
          </label>

          {!isSignIn && (
            <label className="auth-field">
              <span>{authContent.form.confirmPasswordLabel}</span>
              <input
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder={authContent.form.confirmPasswordPlaceholder}
                minLength={6}
                required
              />
            </label>
          )}

          <button className="auth-submit" type="submit">
            {isSignIn ? authContent.submit.signIn : authContent.submit.signUp}
          </button>
        </form>

        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}
      </section>
    </div>
  );
};

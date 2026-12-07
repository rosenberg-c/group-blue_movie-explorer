import "./Auth.css";
import { authContent } from "./Auth.content";

export const Auth = () => {
  return (
    <div className="page auth-page">
      <section aria-labelledby="home-hero-title">
        <h1 id="home-hero-title">{authContent.hero.title}</h1>
        <p>{authContent.hero.description}</p>
      </section>
    </div>
  );
};

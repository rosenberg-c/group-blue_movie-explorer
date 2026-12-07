import { homeContent } from "./Home.content";

export const Home = () => {
  return (
    <div className={`page`}>
      <section className={``} aria-labelledby="home-hero-title">
        <h1 id="home-hero-title" className={``}>
          {homeContent.hero.title}
        </h1>
        <p className={``}>{homeContent.hero.description}</p>
      </section>
    </div>
  );
};

import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <article className="wrap page about">
      <h1>About AminMovie</h1>
      <p>Browse our picks or search for a title to see its story, cast and IMDb rating.
        Open IMDb for more information about a film or series.</p>
      <h2>Your watchlist</h2>
      <p>Use the bookmark to save a title. Opening IMDb from a title page also adds it.
        Your <Link to="/watchlist">watchlist</Link> stays in this browser on this device.</p>
      <h2>Film data and artwork</h2>
      <p>Online results come from <a href="https://www.omdbapi.com/">OMDb</a>.
        Ratings in our selections are snapshots and may change.
        Collection posters and selected backdrops come from <a href="https://www.themoviedb.org/">TMDB</a>.
        AminMovie is not endorsed or certified by TMDB.</p>
      <h2>About the developer</h2>
      <p>Hi, I’m <a href="https://aminabdi.vercel.app">Amin Abdi</a>, a software engineer.
        I built AminMovie with React and React Router to bring movie search and a personal
        watchlist together. <a href="https://aminabdi.vercel.app#contact">Get in touch</a>.</p>
    </article>
  );
}

export default AboutPage;

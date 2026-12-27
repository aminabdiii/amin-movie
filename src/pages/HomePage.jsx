import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import HeroSection from '../components/header/HeroSection';
import Movie from '../components/main/Movie';
import { movies, series } from '../movies';
import SearchResults from './SearchResults';

function Shelf({ title, titles, path }) {
  return (
    <section className="wrap shelf">
      <div className="section-title">
        <h2>{title}</h2>
        <Link to={path}>View all <ArrowUpRight /></Link>
      </div>
      <div className="grid">
        {titles.slice(0, 6).map((movie) => <Movie key={movie.imdbID} movie={movie} />)}
      </div>
    </section>
  );
}

function HomePage() {
  const [params] = useSearchParams();
  const query = params.get('query')?.trim();
  if (query) return <SearchResults key={params.toString()} query={query} />;

  return (
    <>
      <HeroSection />
      <div id="Movies">
        <Shelf title="Editor’s picks" titles={movies} path="/movies" />
        <Shelf title="TV Series" titles={series} path="/series" />
      </div>
    </>
  );
}

export default HomePage;

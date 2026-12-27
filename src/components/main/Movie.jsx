import { Link, useLocation } from 'react-router-dom';
import { useLayoutEffect, useRef, useState } from 'react';
import { Film, Star } from 'lucide-react';
import { SaveButton } from '../Watchlist';
import { duration } from '../../movies';

export function Poster({ movie, eager = false }) {
  const [failed, setFailed] = useState(false);
  const image = movie.Poster;
  return (
    <div className="poster">
      {!failed && image && image !== 'N/A'
        ? <img src={image} alt="" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
        : <span className="placeholder"><Film />Poster unavailable</span>}
    </div>
  );
}

function Rating({ value }) {
  if (!Number(value)) return null;
  return <span className="rating"><Star fill="currentColor" aria-label="IMDb rating" />{value}</span>;
}

export function Metadata({ movie }) {
  const runtime = duration(movie);
  return (
    <div className="meta">
      <Rating value={movie.imdbRating} />
      <span>{movie.Year}</span>
      {runtime && <span className="separated runtime">{runtime}</span>}
      {movie.Rated && movie.Rated !== 'N/A' && <span className="certificate">{movie.Rated}</span>}
      {movie.Genre && movie.Genre !== 'N/A' && (
        <span className="separated genre">{movie.Genre.split(', ').slice(0, 2).join(', ')}</span>
      )}
    </div>
  );
}

// The browser may restore scroll while the results are still loading.
let lastCard;

function Movie({ movie }) {
  const { key } = useLocation();
  const link = useRef(null);

  useLayoutEffect(() => {
    if (lastCard?.key !== key || lastCard.id !== movie.imdbID) return;
    link.current.focus({ preventScroll: true });
    window.scrollTo(0, lastCard.top);
    lastCard = null;
  }, [key, movie.imdbID]);

  function remember(event) {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey) {
      lastCard = { key, id: movie.imdbID, top: window.scrollY };
    }
  }

  return (
    <article className="movie">
      <Link ref={link} onClick={remember} to={'/MovieDetails?id=' + movie.imdbID} state={{ fromList: true }}>
        <Poster movie={movie} />
        <h3>{movie.Title}</h3>
        <div className="byline">
          {movie.Year}
          <span aria-hidden="true">·</span>
          {Number(movie.imdbRating)
            ? <Rating value={movie.imdbRating} />
            : <span>{movie.Type === 'series' ? 'TV Series' : movie.Type}</span>}
        </div>
      </Link>
      <SaveButton movie={movie} compact />
    </article>
  );
}

export default Movie;

import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { findTitle } from '../../movies';
import { SaveButton } from '../Watchlist';
import { Metadata } from '../main/Movie';
import './hero.css';

const slides = [
  { title: findTitle('tt15239678'), art: 'dune' },
  { title: findTitle('tt0816692'), art: 'interstellar' },
  { title: findTitle('tt1877830'), art: 'batman' },
  { title: findTitle('tt14452776'), art: 'bear' },
];

function HeroSection() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const { title: movie, art } = slides[index];

  function move(step) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }

  function onSwipe(event) {
    if (!start.current || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.clientX;
    const dy = touch.clientY - start.current.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
  }

  return (
    <section className={'hero ' + art} aria-roledescription="carousel" aria-label="Featured titles"
      onTouchStart={(event) => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={onSwipe}>
      <img className="scene" src={'/featured/' + art + '.webp'} alt="" />
      <div className="wrap">
        <div aria-live="polite" aria-atomic="true">
          <h1>{movie.Title}</h1>
          <Metadata movie={movie} />
          <p>{movie.Plot}</p>
        </div>
        <div className="actions">
          <Link className="button primary" to={'/MovieDetails?id=' + movie.imdbID} state={{ fromList: true }}>
            View details <ArrowRight />
          </Link>
          <SaveButton movie={movie} />
        </div>
        <div className="controls">
          <div className="indicators">
            {slides.map(({ title }, i) => (
              <button key={title.imdbID} aria-label={'Show ' + title.Title}
                aria-current={index === i} onClick={() => setIndex(i)} />
            ))}
          </div>
          <button aria-label="Previous title" onClick={() => move(-1)}><ChevronLeft /></button>
          <button aria-label="Next title" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

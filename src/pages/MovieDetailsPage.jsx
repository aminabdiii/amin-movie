import { useContext } from 'react';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Watchlist, SaveButton } from '../components/Watchlist';
import { Metadata, Poster } from '../components/main/Movie';
import PageLoading from '../components/features/PageLoading';
import Message from '../components/features/Message';
import { findTitle } from '../movies';
import useMovies from '../useMovies';
import './details.css';

function Details({ movie }) {
  const { ids, change } = useContext(Watchlist);
  const facts = {
    Type: movie.Type === 'series' ? 'TV Series' : movie.Type,
    Genres: movie.Genre,
    Director: movie.Director,
    Cast: movie.Actors,
    Released: movie.Released,
    Country: movie.Country,
    Languages: movie.Language,
  };

  return (
    <article className="details">
      <Poster movie={movie} eager />
      <div className="identity">
        <h1>{movie.Title}</h1>
        <Metadata movie={movie} />
      </div>
      <div className="story">
        <p>{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'No synopsis available.'}</p>
        <div className="actions">
          <SaveButton movie={movie} />
          <a className="button primary" href={'https://www.imdb.com/title/' + movie.imdbID + '/'}
            target="_blank" rel="noreferrer" aria-describedby="save-note"
            onClick={() => {
              if (!ids?.includes(movie.imdbID)) change(movie, true);
            }}>
            View IMDb <ArrowUpRight />
          </a>
        </div>
        <p id="save-note">Opening IMDb also saves this title to your watchlist.</p>
        <dl>
          {Object.entries(facts).map(([label, value]) => value && value !== 'N/A' && (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function RemoteDetails({ id }) {
  const { data, loading, error, retry } = useMovies({ id });
  if (loading) return <PageLoading />;
  if (error === 'missing') return <Message title="Title not found" />;
  if (!data) return <Message title="Couldn’t load this title" retry={retry} />;
  return <Details movie={data} />;
}

function MovieDetailsPage() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const id = params.get('id');
  const movie = findTitle(id);
  if (!id) return <Navigate to="/Home" replace />;
  if (!/^tt\d{7,10}$/.test(id)) return <Message title="Title not found" />;

  return (
    <div className="wrap detail-page">
      <button className="back" onClick={() => state?.fromList ? navigate(-1) : navigate('/Home')}>
        <ArrowLeft /> {state?.fromList ? 'Back' : 'Discover'}
      </button>
      {movie ? <Details key={id} movie={movie} /> : <RemoteDetails key={id} id={id} />}
    </div>
  );
}

export default MovieDetailsPage;

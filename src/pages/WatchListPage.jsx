import { useContext } from 'react';
import { Bookmark } from 'lucide-react';
import { Watchlist } from '../components/Watchlist';
import Movie from '../components/main/Movie';
import Message from '../components/features/Message';
import PageLoading from '../components/features/PageLoading';
import useMovies from '../useMovies';
import { findTitle } from '../movies';

function SavedMovie({ id }) {
  const { change } = useContext(Watchlist);
  const { data, loading, retry } = useMovies({ id });
  if (loading) return <PageLoading />;
  if (data) return <Movie movie={data} />;

  return (
    <div className="missing">
      <p>Couldn’t load {id}</p>
      <button onClick={retry}>Try again</button>
      <button onClick={() => change({ imdbID: id, Title: id }, false)}>Remove</button>
    </div>
  );
}

function WatchListPage() {
  const { ids } = useContext(Watchlist);
  return (
    <section className="wrap page">
      <h1>Watchlist</h1>
      {!ids ? (
        <Message title="Couldn’t read your watchlist">
          Check browser storage and reload this page. Your saved data hasn’t been changed.
        </Message>
      ) : !ids.length ? (
        <Message title="Your watchlist is empty" icon={Bookmark}>
          Tap the bookmark on a movie or series to save it on this device.
        </Message>
      ) : (
        <div className="grid">
          {ids.map((id) => {
            const movie = findTitle(id);
            return movie ? <Movie key={id} movie={movie} /> : <SavedMovie key={id} id={id} />;
          })}
        </div>
      )}
    </section>
  );
}

export default WatchListPage;

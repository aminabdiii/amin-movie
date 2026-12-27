import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import Movie from '../components/main/Movie';
import PageLoading from '../components/features/PageLoading';
import Message from '../components/features/Message';
import { findTitle, localSearch } from '../movies';
import useMovies from '../useMovies';

const filters = { '': 'All', movie: 'Movies', series: 'TV Series' };

function SearchResults({ query }) {
  const [params, setParams] = useSearchParams();
  const type = ['movie', 'series'].includes(params.get('type')) ? params.get('type') : '';
  const page = Number(params.get('page')) || 1;
  const { data, error, loading, retry } = useMovies({ query, type, page });
  const unavailable = error && !['missing', 'broad', 'invalid'].includes(error);
  const titles = unavailable ? localSearch(query, type) : data?.Search || [];
  const pages = Math.min(999, Math.ceil(Number(data?.totalResults) / 10));

  function search(nextType, nextPage = 1) {
    const next = new URLSearchParams({ query });
    if (nextType) next.set('type', nextType);
    if (nextPage !== 1) next.set('page', String(nextPage));
    setParams(next);
  }

  return (
    <section className="wrap page">
      <h1>Results for “{query}”</h1>
      <div className="filters" aria-label="Filter results" role="group">
        {Object.entries(filters).map(([value, name]) => (
          <button key={value} aria-pressed={type === value} onClick={() => search(value)}>{name}</button>
        ))}
      </div>
      {loading ? <PageLoading /> : titles.length ? (
        <>
          {unavailable && <p className="warning" role="status">
            Online search unavailable. Showing picks from our collection.
            <button onClick={retry}>Try again</button>
          </p>}
          <div className="grid">
            {titles.map((movie) => (
              <Movie key={movie.imdbID} movie={findTitle(movie.imdbID) || movie} />
            ))}
          </div>
          {pages > 1 && <div className="pagination">
            <button className="circle" aria-label="Previous page" disabled={page <= 1}
              onClick={() => search(type, page - 1)}><ChevronLeft /></button>
            <span>Page {page} of {pages}</span>
            <button className="circle" aria-label="Next page" disabled={page >= pages}
              onClick={() => search(type, page + 1)}><ChevronRight /></button>
          </div>}
        </>
      ) : unavailable ? (
        <Message title="Online search is unavailable" retry={retry}>
          No matches in our local collection. You can still browse the editor’s picks.
        </Message>
      ) : (
        <Message icon={SearchX} title={error === 'broad' ? 'Too many matches' : 'No results'}>
          Try a different title or change the filter.
        </Message>
      )}
    </section>
  );
}

export default SearchResults;

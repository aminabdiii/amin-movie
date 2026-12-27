import { createContext, useContext, useEffect, useState } from 'react';
import { Bookmark, Check, Plus } from 'lucide-react';
import { readWatchlist, updateWatchlist } from '../watchlist';

export const Watchlist = createContext(null);

export function WatchlistProvider({ children }) {
  const [ids, setIds] = useState(readWatchlist);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    function sync(event) {
      if (event.key === 'watched' || !event.key) setIds(readWatchlist());
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timeout);
  }, [notice]);

  function change(movie, save) {
    const next = updateWatchlist(movie.imdbID, save);
    if (next) setIds(next);
    setNotice({
      text: next
        ? movie.Title + (save ? ' added to watchlist' : ' removed from watchlist')
        : 'Could not update your watchlist. Check browser storage.',
    });
  }

  return (
    <Watchlist.Provider value={{ ids, change }}>
      {children}
      <div role="status" className="notice">{notice?.text}</div>
    </Watchlist.Provider>
  );
}

export function SaveButton({ movie, compact = false }) {
  const { ids, change } = useContext(Watchlist);
  const saved = ids?.includes(movie.imdbID) ?? false;
  const Icon = saved ? Check : Plus;
  const action = saved ? 'Remove ' + movie.Title + ' from watchlist' : 'Add ' + movie.Title + ' to watchlist';

  return (
    <button
      type="button"
      className={compact ? 'save' : 'button secondary'}
      aria-label={action}
      title={action}
      aria-pressed={saved}
      onClick={() => change(movie, !saved)}>
      {compact ? <Bookmark fill={saved ? 'currentColor' : 'none'} /> : <><Icon />{saved ? 'Saved' : 'Watchlist'}</>}
    </button>
  );
}

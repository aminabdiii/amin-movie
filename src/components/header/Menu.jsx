import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Compass, Film, Search, Tv, X } from 'lucide-react';
import styles from './Header.module.css';

const links = [
  { to: '/Home', label: 'Discover', Icon: Compass },
  { to: '/movies', label: 'Movies', Icon: Film },
  { to: '/series', label: 'TV Series', Icon: Tv },
  { to: '/watchlist', label: 'Watchlist', Icon: Bookmark },
];

function Menu() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('query') || '');
  const [open, setOpen] = useState(false);
  const input = useRef(null);
  const opener = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onKey(event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest('input, textarea, select, [contenteditable]')) return;
      event.preventDefault();
      if (open) input.current.select();
      else setOpen(true);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) input.current.select();
  }, [open]);

  function close() {
    setOpen(false);
    input.current.blur();
    requestAnimationFrame(() => opener.current?.focus());
  }

  function submit(event) {
    event.preventDefault();
    if (query.trim()) navigate('/Home?' + new URLSearchParams({ query: query.trim() }));
  }

  return (
    <header className={styles.header}>
      <div className={'wrap ' + styles.bar} data-search={open}>
        <Link to="/Home" className={styles.logo} aria-label="AminMovie home">
          <span>aminmovie<span>.</span></span>
        </Link>
        <nav className={styles.nav} aria-label="Main">
          {links.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to}>
              <Icon />{label}
            </NavLink>
          ))}
        </nav>
        <button ref={opener} className={styles.opener} aria-label="Open search"
          aria-expanded={open} aria-controls="search" onClick={() => setOpen(true)}>
          <Search />
        </button>
        <form id="search" className={styles.search} role="search" onSubmit={submit}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              close();
            }
          }}>
          <button type="button" aria-label="Close search" className={styles.close} onClick={close}>
            <ArrowLeft />
          </button>
          <input type="search" ref={input} value={query} onChange={(e) => setQuery(e.target.value)}
            aria-label="Search movies and series" aria-keyshortcuts="/" placeholder="Search movies, series..."
            maxLength={120} enterKeyHint="search" autoComplete="off" />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => {
              setQuery('');
              input.current.focus();
            }}><X size={18} /></button>
          )}
          <button aria-label="Search" disabled={!query.trim()}><Search /></button>
          {!query && <kbd aria-hidden="true">/</kbd>}
        </form>
      </div>
    </header>
  );
}

export default Menu;

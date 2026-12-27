import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WatchlistProvider } from './components/Watchlist';
import Menu from './components/header/Menu';
import PageLoading from './components/features/PageLoading';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { movies, series } from './movies';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const WatchListPage = lazy(() => import('./pages/WatchListPage'));
const MovieDetailsPage = lazy(() => import('./pages/MovieDetailsPage'));
const CollectionPage = lazy(() => import('./pages/CollectionPage'));

function Layout() {
  const location = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    if (navigation === 'POP') return;
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.key, navigation]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Menu key={location.key} />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route index element={<Navigate to={'/Home' + location.search} replace />} />
            <Route path="/Home" element={<HomePage />} />
            <Route path="/movies" element={<CollectionPage title="Movies" titles={movies} />} />
            <Route path="/series" element={<CollectionPage title="TV Series" titles={series} />} />
            <Route path="/About" element={<AboutPage />} />
            <Route path="/watchlist" element={<WatchListPage />} />
            <Route path="/MovieDetails" element={<MovieDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="wrap">
        <Link to="/About">About AminMovie</Link>
        <a href="https://t.me/AminAP9" target="_blank" rel="noreferrer">@AminAP9 <ArrowUpRight /></a>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <Layout />
      </WatchlistProvider>
    </BrowserRouter>
  );
}

export default App;

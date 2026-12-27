import catalog from './catalog.json' with { type: 'json' };

export const movies = catalog.filter((movie) => movie.Type === 'movie');
export const series = catalog.filter((movie) => movie.Type === 'series');
export const findTitle = (id) => catalog.find((movie) => movie.imdbID === id);

export function duration(movie) {
  if (movie.Type === 'series' && Number(movie.totalSeasons)) {
    return movie.totalSeasons + (movie.totalSeasons === '1' ? ' season' : ' seasons');
  }
  const minutes = Number(movie.Runtime?.match(/^(\d+) min$/)?.[1]);
  if (!minutes) return null;
  const hours = Math.floor(minutes / 60);
  return [hours && hours + 'h', minutes % 60 && (minutes % 60) + 'm'].filter(Boolean).join(' ');
}

export function localSearch(query, type) {
  const words = query.toLowerCase().split(/\s+/);
  return catalog.filter((movie) =>
    (!type || type === movie.Type) &&
    words.every((word) => movie.Title.toLowerCase().includes(word))
  );
}

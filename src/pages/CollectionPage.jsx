import { useSearchParams } from 'react-router-dom';
import Movie from '../components/main/Movie';

function CollectionPage({ title, titles }) {
  const [params, setParams] = useSearchParams();
  const genres = [...new Set(titles.flatMap((movie) => movie.Genre.split(', ')))].sort();
  const genre = genres.includes(params.get('genre')) ? params.get('genre') : '';
  const filtered = genre ? titles.filter((movie) => movie.Genre.split(', ').includes(genre)) : titles;

  return (
    <section className="wrap page">
      <div className="section-title">
        <h1>{title}</h1>
        <select aria-label="Genre" value={genre}
          onChange={(event) => setParams(event.target.value ? { genre: event.target.value } : {})}>
          <option value="">All genres</option>
          {genres.map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      <div className="grid">
        {filtered.map((movie) => <Movie key={movie.imdbID} movie={movie} />)}
      </div>
    </section>
  );
}

export default CollectionPage;

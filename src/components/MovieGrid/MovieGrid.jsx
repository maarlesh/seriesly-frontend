import { useState, useEffect } from 'react';
import './MovieGrid.css';
import LazyImage from '../LazyImage/LazyImage';

const fallbackMovies = [
  {
    id: '1',
    title: 'Inception',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/291820/posters/gyqQpQh5pXn7lP4X9pysQ2keOXf.jpg',
  },
];

const chunkSize = 24; // number of cards to show initially and per "load more"

const MovieGrid = ({ caption, year }) => {
  const [movies, setMovies] = useState(fallbackMovies);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(chunkSize);

  useEffect(() => {
    let mounted = true;
    async function fetchTrending() {
      try {
        const res = await fetch('http://localhost:3000/search/movies/filter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(year ? { year } : {}),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (mounted && json && Array.isArray(json.data)) {
          const mapped = json.data.map((m) => ({
            id: String(m.id),
            title: m.name || m.title || '',
            imageUrl: m.image
              ? (m.image.startsWith('http') ? m.image : `https://artworks.thetvdb.com${m.image}`)
              : '',
          }));
          setMovies(mapped);
          setVisibleCount(chunkSize);
        }
      } catch (err) {
        console.error('Failed to fetch trending movies:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchTrending();
    return () => {
      mounted = false;
    };
  }, [year]);

  const loadMore = () => setVisibleCount((c) => Math.min(movies.length, c + chunkSize));

  return (
    <div className="movie-carousel">
      <h2>{caption}</h2>
      {loading && <div className="movie-loading">Loading...</div>}

      <div className="movie-grid">
        {movies.slice(0, visibleCount).map((movie) => (
          <div key={movie.id} className="movie-card">
            <LazyImage src={movie.imageUrl} alt={movie.title} className="lazy-image" />
            <div className="movie-title">{movie.title}</div>
          </div>
        ))}
      </div>

      {visibleCount < movies.length && (
        <div className="load-more-wrap">
          <button className="load-more" onClick={loadMore}>Load more</button>
        </div>
      )}
    </div>
  );
};

export default MovieGrid;

import { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './MovieGrid.css';

const fallbackMovies = [
  {
    id: '1',
    title: 'Inception',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/291820/posters/gyqQpQh5pXn7lP4X9pysQ2keOXf.jpg',
  },
];

const MovieGrid = ({caption, year}) => {
  const [movies, setMovies] = useState(fallbackMovies);
  const [loading, setLoading] = useState(true);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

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
        }
      } catch (err) {
        console.error('Failed to fetch trending movies:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchTrending();
    return () => { mounted = false; };
  }, [year]);

  return (
    <div className="movie-carousel">
      <h2>{caption}</h2>
      {loading && <div className="movie-loading">Loading...</div>}
      <Slider {...settings}>
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img src={movie.imageUrl} alt={movie.title} />
            <div className="movie-title">{movie.title}</div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default MovieGrid;

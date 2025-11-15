import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './MovieGrid.css';

const sampleMovies = [
  {
    id: '1',
    title: 'Inception',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/291820/posters/gyqQpQh5pXn7lP4X9pysQ2keOXf.jpg',
  },
  {
    id: '2',
    title: 'The Dark Knight',
    imageUrl: 'https://artworks.thetvdb.com/banners/v4/movie/289/posters/67c8b5a2590a1.jpg',
  },
  {
    id: '3',
    title: 'Interstellar',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/24744/posters/25487641.jpg',
  },
  {
    id: '4',
    title: 'Parasite',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/1256/posters/1256.jpg',
  },
  {
    id: '5',
    title: 'Avengers: Endgame',
    imageUrl: 'https://artworks.thetvdb.com/banners/v4/movie/289/posters/67c8b5a2590a1.jpg',
  },
  {
    id: '6',
    title: 'DUDE',
    imageUrl: 'https://artworks.thetvdb.com/banners/v4/movie/369108/posters/68a8762de3d06.jpg',
  },
  {
    id: '7',
    title: 'Toy Story 4',
    imageUrl: 'https://artworks.thetvdb.com/banners/movies/4892/posters/4892.jpg',
  }
];

const MovieGrid = ({caption}) => {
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

  return (
    <div className="movie-carousel">
      <h2>{caption}</h2>
      <Slider {...settings}>
        {sampleMovies.map((movie) => (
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

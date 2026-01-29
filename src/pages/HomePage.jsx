import React from 'react';
import MovieGrid from '../components/MovieGrid/MovieGrid';

const HomePage = () => {
  return (
    <div>
      <MovieGrid caption="Newly Added" year={2026} />
      <MovieGrid caption="Popular Movies" />
    </div>
  );
};

export default HomePage;

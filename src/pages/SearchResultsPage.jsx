import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './SearchResultsPage.css';
import LazyImage from '../components/LazyImage/LazyImage';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('title');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3000/search?title=${encodeURIComponent(query)}`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    }
  }, [query]);

  const [visibleCount, setVisibleCount] = useState(24);
  const sentinelRef = React.useRef(null);

  useEffect(() => {
    setVisibleCount(24);
  }, [results]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    if (!('IntersectionObserver' in window)) return; // bail if not supported

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCount((c) => Math.min(results.length, c + 24));
          }
        });
      },
      { rootMargin: '200px' }
    );

    obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [results]);

  return (
    <div className="search-results-page">
      <h2>Search Results for: "{query}"</h2>
      {loading ? (
        <p>Loading...</p>
      ) : results.length > 0 ? (
        <>
          <div className="results-grid">
            {results.slice(0, visibleCount).map((item) => (
              <div key={item.id} className="result-card">
                <LazyImage src={item.thumbnail_url} alt={item.name} className="lazy-image" />
                <div className="result-title">{item.name}</div>
                <div className="result-title">{item.year}</div>
                <div className="result-title">{item.director}</div>
              </div>
            ))}
          </div>

          <div ref={sentinelRef} style={{ height: 1 }} />

          {visibleCount < results.length && (
            <div style={{ textAlign: 'center', margin: 16 }}>
              <small>Loading more results...</small>
            </div>
          )}
        </>
      ) : (
        <p>No results found</p>
      )}
    </div>
  );
};

export default SearchResultsPage;

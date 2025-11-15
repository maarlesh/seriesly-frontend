import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?title=${encodeURIComponent(searchQuery)}`);
    }
  };

  const triggerSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?title=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        Seriesly
      </div>
      <div className="nav-links">
        <div className="search-container">
          <span className="search-icon" onClick={triggerSearch}>🔍</span>
          <input 
            type="text" 
            className="search-bar" 
            placeholder="Search movies, series..." 
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleSearchSubmit}
          />
        </div>
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
};

export default NavBar;

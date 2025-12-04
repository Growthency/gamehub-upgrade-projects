import React, { useState, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { useLocation } from 'react-router-dom'; // <-- Notun Import
import GameCard from '../components/GameCard';
import useTitle from '../hooks/useTitle';
import gamesData from '../games.json';
import Loader from '../components/Loader';

const AllGames = () => {
  useTitle('All Games');
  const location = useLocation(); // <-- Data receive korar jonno
  const [loading, setLoading] = useState(true);
  
  const [games, setGames] = useState(gamesData);
  const [sortOrder, setSortOrder] = useState('default');
  const [filterCategory, setFilterCategory] = useState('All');

  // Check if category came from Homepage
  useEffect(() => {
    if (location.state && location.state.category) {
      setFilterCategory(location.state.category);
    }
  }, [location.state]);

  // Fake loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  // Sorting & Filtering Logic
  useEffect(() => {
    let updatedGames = [...gamesData];

    // Filter
    if (filterCategory !== 'All') {
      updatedGames = updatedGames.filter(game => game.category === filterCategory);
    }

    // Sort
    if (sortOrder === 'asc') {
      updatedGames.sort((a, b) => parseFloat(a.ratings) - parseFloat(b.ratings));
    } else if (sortOrder === 'desc') {
      updatedGames.sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings));
    }

    setGames(updatedGames);
  }, [sortOrder, filterCategory]);

  const pageAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    config: { duration: 500 },
  });

  if (loading) return <Loader />;

  const categories = ['All', ...new Set(gamesData.map(g => g.category))];

  return (
    <animated.div style={pageAnimation} className="page-container">
      <h2 className="section-title">All Games Collection</h2>

      {/* Filter & Sort Controls */}
      <div className="filter-sort-container" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        marginBottom: '40px',
        flexWrap: 'wrap'
      }}>
        
        {/* Sort Dropdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label style={{ color: '#a0a0a0', fontSize: '0.9rem' }}>Sort By Rating:</label>
          <select 
            onChange={(e) => setSortOrder(e.target.value)} 
            style={{ 
              padding: '10px 20px', 
              borderRadius: '8px', 
              background: '#2a2a4e', 
              color: '#fff', 
              border: '1px solid #404066',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="default">Default</option>
            <option value="asc">Rating (Low to High)</option>
            <option value="desc">Rating (High to Low)</option>
          </select>
        </div>

        {/* Filter Dropdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label style={{ color: '#a0a0a0', fontSize: '0.9rem' }}>Filter Category:</label>
          <select 
            value={filterCategory} // <-- Bind value to state
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ 
              padding: '10px 20px', 
              borderRadius: '8px', 
              background: '#2a2a4e', 
              color: '#fff', 
              border: '1px solid #404066',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
      
      {games.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '3rem', color: '#a0a0a0' }}>
          <h3>No games found in this category.</h3>
        </div>
      )}
    </animated.div>
  );
};

export default AllGames;
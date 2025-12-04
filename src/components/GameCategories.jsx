import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = ['RPG', 'FPS', 'Adventure','Action-Adventure','Roguelike'];

const GameCategories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate('/all-games', { state: { category } });
  };

  return (
    <section className="page-container" style={{ textAlign: 'center' }}>
      <h2 className="section-title">Browse Categories</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {categories.map(cat => (
          <div 
            key={cat} 
            onClick={() => handleCategoryClick(cat)} 
            style={{ 
              padding: '1rem 2.5rem', 
              background: '#2a2a4e', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              border: '1px solid #404066',
              color: '#e0e0e0',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.background = '#f9a826'}
            onMouseOut={(e) => e.target.style.background = '#2a2a4e'}
          >
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
};

export default GameCategories;
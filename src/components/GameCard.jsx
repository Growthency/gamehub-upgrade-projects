import React from 'react';
import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
  const { id, title, coverPhoto, category, ratings, description } = game;

  return (
    <div className="game-card">
      <figure>
        <img src={coverPhoto} alt={title} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f9a826', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <span>{category}</span>
            <span>⭐ {ratings}</span>
        </div>
        {/* Short Description (Requirement) */}
        <p style={{ fontSize: '0.9rem', color: '#a0a0a0', marginBottom: '1rem' }}>
            {description ? description.slice(0, 60) + '...' : 'No description available.'}
        </p>
        <div className="card-footer">
          {/* "See More" Button (Requirement) */}
          <Link to={`/game/${id}`} className="btn btn-secondary" style={{ width: '100%' }}>
            See More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
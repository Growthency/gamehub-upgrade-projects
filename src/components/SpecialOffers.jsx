import React from 'react';

const SpecialOffers = () => {
  return (
    <section className="page-container">
      <h2 className="section-title">Special Offers</h2>
      <div style={{ 
        background: 'linear-gradient(90deg, #f9a826 0%, #ff5e62 100%)', 
        padding: '3rem', 
        borderRadius: '12px', 
        textAlign: 'center',
        color: '#fff' 
      }}>
        <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>Weekend Madness Sale!</h3>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Get up to 70% OFF on all AAA titles. Limited time only.</p>
        <button className="btn" style={{ background: '#fff', color: '#ff5e62', fontWeight: 'bold' }}>Grab Deal</button>
      </div>
    </section>
  );
};

export default SpecialOffers;
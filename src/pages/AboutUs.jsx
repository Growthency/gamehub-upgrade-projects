import React from 'react';
import useTitle from '../hooks/useTitle';

const AboutUs = () => {
  useTitle('About Us');
  return (
    <div className="page-container">
      <h2 className="section-title">About GameHub</h2>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', color: '#e0e0e0', lineHeight: '1.8' }}>
        <p style={{ marginBottom: '1rem' }}>
          Welcome to GameHub, the ultimate destination for game enthusiasts. 
          Our mission is to connect gamers with the best indie and AAA titles available.
        </p>
        <p>
          Founded in 2024, we strive to support developers and provide a seamless 
          discovery experience for players worldwide. Whether you are looking for action, 
          adventure, or RPGs, we have it all.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
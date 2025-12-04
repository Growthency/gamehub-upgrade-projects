import React from 'react';

const FaqSection = () => {
  return (
    <section className="page-container">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: '#2a2a4e', padding: '1.5rem', marginBottom: '1rem', borderRadius: '8px' }}>
          <h4 style={{ color: '#f9a826', marginBottom: '0.5rem' }}>Is GameHub free to use?</h4>
          <p style={{ color: '#a0a0a0' }}>Yes, browsing and creating an account is completely free.</p>
        </div>
        <div style={{ background: '#2a2a4e', padding: '1.5rem', marginBottom: '1rem', borderRadius: '8px' }}>
          <h4 style={{ color: '#f9a826', marginBottom: '0.5rem' }}>How can I contact support?</h4>
          <p style={{ color: '#a0a0a0' }}>You can reach us via the Contact page or email support@gamehub.com.</p>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
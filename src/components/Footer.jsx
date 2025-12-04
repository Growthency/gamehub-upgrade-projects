import React from 'react';
import { Link } from 'react-router-dom';
import logo from "/logo.png";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
     
        <aside>
          <Link to="/" className="logo" style={{ fontSize: '2rem', marginBottom: '1rem', display: 'block' }}>
            <img src={logo} alt="" />
          </Link>
          <p style={{ color: '#a0a0a0', fontSize: '0.9rem' }}>
            The ultimate destination for game enthusiasts. Discover, review, and enjoy.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#f9a826', fontWeight: 'bold' }}>Facebook</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#f9a826', fontWeight: 'bold' }}>LinkedIn</a>
          </div>
        </aside>

        <nav>
          <h3>Services</h3>
          <Link to="/">Branding</Link>
          <Link to="/">Design</Link>
          <Link to="/">Marketing</Link>
          <Link to="/">Advertisement</Link>
        </nav>
        <nav>
          <h3>Company</h3>
          <Link to="/about-us">About us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/">Jobs</Link>
          <Link to="/">Press kit</Link>
        </nav>
        <nav>
          <h3>Legal</h3>
          <Link to="/">Terms of use</Link>
          <Link to="/">Privacy policy</Link>
          <Link to="/">Cookie policy</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>Copyright © {new Date().getFullYear()} - All right reserved by GameHub</p>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-section" style={{ backgroundColor: 'var(--color-dark)', color: 'var(--color-bg-alt)', paddingBottom: '2rem' }}>
      <div className="container px-4 md:px-8">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }} className="footer-grid">
          
          <div className="footer-brand" style={{ gridColumn: 'span 2' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'var(--color-gold)' }}>Pukhraj</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '300px', marginBottom: '2rem' }}>
              Crafting timeless luxury and preserving Indian heritage through exquisite fine jewellery.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', letterSpacing: '1px' }}>
              <a href="#" style={{ color: 'var(--color-gold)' }}>IG</a>
              <a href="#" style={{ color: 'var(--color-gold)' }}>FB</a>
              <a href="#" style={{ color: 'var(--color-gold)' }}>X</a>
              <a href="#" style={{ color: 'var(--color-gold)' }}>YT</a>
            </div>
          </div>

          <div>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', marginBottom: '1.5rem', color: 'var(--color-gold)' }}>Explore</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/bridal">Bridal Edit</Link></li>
              <li><Link to="/new-arrivals">New Arrivals</Link></li>
              <li><Link to="/journal">Journal</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', marginBottom: '1.5rem', color: 'var(--color-gold)' }}>Assistance</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/shipping">Shipping & Returns</Link></li>
              <li><Link to="/care">Jewellery Care</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
            </ul>
          </div>

        </div>

        <div style={{ 
          borderTop: '1px solid rgba(185, 151, 91, 0.2)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.5)'
        }}>
          <p>&copy; {new Date().getFullYear()} Pukhraj Jewellery. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>

      </div>

      <style>{`
        .footer-section { paddingTop: 6rem; }
        @media (max-width: 768px) {
          .footer-section { paddingTop: 3rem; }
          .footer-brand { grid-column: span 1 !important; }
          .footer-grid { gap: 2.5rem !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;

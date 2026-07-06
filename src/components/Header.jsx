import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Main Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        backgroundColor: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-border)',
        zIndex: 1000,
        padding: '1.5rem 0',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Mobile Menu Icon */}
          <button 
            className="mobile-menu-btn"
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} color="var(--color-primary-text)" />
          </button>

          {/* Desktop Navigation (Left) */}
          <nav className="desktop-nav" style={{ flex: 1 }}>
            <ul style={{ display: 'flex', gap: '3rem', listStyle: 'none' }}>
              {['New In', 'Collections', 'Bridal'].map((item) => (
                <li key={item}>
                  <Link to="#" className="nav-link" style={{ 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase', 
                    fontWeight: 400,
                    color: 'var(--color-primary-text)',
                    fontFamily: 'var(--font-sans)',
                    letterSpacing: '2px',
                    transition: 'color 0.3s ease'
                  }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Minimalist Logo */}
          <div style={{ flex: 1, textAlign: 'center' }} className="logo-container">
            <Link to="/" style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: '3rem', 
              letterSpacing: '-1px',
              textTransform: 'uppercase',
              color: 'var(--color-primary-text)',
              fontWeight: 400,
              lineHeight: 1
            }}>
              Pukhraj
            </Link>
          </div>

          {/* Right Icons */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', gap: '2rem', alignItems: 'center' }}>
            <Search size={20} strokeWidth={1} color="var(--color-primary-text)" style={{ cursor: 'pointer' }} />
            <User size={20} strokeWidth={1} color="var(--color-primary-text)" style={{ cursor: 'pointer' }} className="desktop-icon" />
            <Heart size={20} strokeWidth={1} color="var(--color-primary-text)" style={{ cursor: 'pointer' }} className="desktop-icon" />
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <ShoppingBag size={20} strokeWidth={1} color="var(--color-primary-text)" />
              <span style={{ 
                position: 'absolute', 
                top: '-2px', 
                right: '-8px', 
                fontSize: '0.6rem', 
                background: 'transparent',
                color: 'var(--color-primary-text)',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '400'
              }}>0</span>
            </div>
          </div>

        </div>

        <style>{`
          @media (max-width: 992px) {
            .desktop-nav, .desktop-icon { display: none !important; }
            .mobile-menu-btn { display: block !important; }
            .logo-container { text-align: center !important; }
          }
          .nav-link:hover { color: var(--color-secondary-text) !important; }
        `}</style>
      </header>
    </>
  );
};

export default Header;

import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Necklaces', image: 'https://loremflickr.com/400/600/fashion,editorial,jewelry/all?random=30' },
  { id: 2, name: 'Earrings', image: 'https://loremflickr.com/400/600/fashion,editorial,jewelry/all?random=31' },
  { id: 3, name: 'Rings', image: 'https://loremflickr.com/400/600/fashion,editorial,jewelry/all?random=32' },
  { id: 4, name: 'Bracelets', image: 'https://loremflickr.com/400/600/fashion,editorial,jewelry/all?random=33' }
];

const CollectionSection = () => {
  return (
    <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ padding: '0 2rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 className="vogue-heading" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--color-primary-text)' }}>
            The Collections
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem'
        }} className="collection-grid">
          
          {categories.map((cat) => (
            <Link to={`/category/${cat.id}`} key={cat.id} style={{ display: 'block', position: 'relative', overflow: 'hidden', group: 'true' }}>
              
              <div style={{
                width: '100%',
                aspectRatio: '2/3',
                overflow: 'hidden',
                marginBottom: '1rem',
                backgroundColor: 'var(--color-bg-alt)'
              }}>
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  className="cat-img"
                />
              </div>
              
              <p style={{ 
                fontFamily: 'var(--font-sans)', 
                fontSize: '0.8rem', 
                textTransform: 'uppercase',
                letterSpacing: '2px',
                color: 'var(--color-primary-text)',
                textAlign: 'center'
              }}>
                {cat.name}
              </p>
            </Link>
          ))}
          
        </div>
      </div>
      <style>{`
        .cat-img { transition: transform 0.8s ease; filter: grayscale(20%); }
        .cat-img:hover { transform: scale(1.05); filter: grayscale(0%); }
        @media (max-width: 1024px) {
          .collection-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 2rem !important; }
        }
        @media (max-width: 640px) {
          .collection-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default CollectionSection;

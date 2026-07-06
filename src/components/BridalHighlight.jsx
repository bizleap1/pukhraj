import React from 'react';

const BridalHighlight = () => {
  return (
    <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ padding: '0 2rem' }}>
        
        <div style={{
          width: '100%',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '4rem'
        }} className="promo-banner">
          
          <div style={{ flex: 1, padding: '2rem 0' }} className="promo-text">
            <p className="text-label" style={{ marginBottom: '1.5rem' }}>The Signature Collection</p>
            <h2 className="vogue-heading" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '2rem', color: 'var(--color-primary-text)' }}>
              Make It <br/> Yours.
            </h2>
            <p style={{ color: 'var(--color-secondary-text)', fontSize: '1rem', marginBottom: '3rem', maxWidth: '400px', lineHeight: 1.8 }}>
              Personalized demi-fine jewelry. Engrave your initials, special dates, or secret messages on our bestselling pendants and bracelets. A touch of elegance unique to you.
            </p>
            <button className="btn-primary" style={{ paddingBottom: '10px' }}>Shop Personalized</button>
          </div>

          <div style={{ flex: 1.2, height: '600px', position: 'relative' }} className="promo-image">
            <img 
              src="https://loremflickr.com/800/1000/jewelry,editorial,necklace/all?random=9" 
              alt="Personalized Jewellery" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(15%)' }}
            />
            {/* Minimalist floating text overlay for magazine effect */}
            <div style={{
              position: 'absolute',
              bottom: '-30px',
              left: '-30px',
              backgroundColor: 'var(--color-bg)',
              padding: '2rem',
              maxWidth: '300px'
            }} className="promo-float">
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--color-primary-text)' }}>
                "True luxury is truly personal."
              </p>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .promo-banner { flex-direction: column !important; gap: 2rem !important; }
          .promo-text { padding: 0 !important; text-align: center; }
          .promo-text p { margin-left: auto; margin-right: auto; }
          .promo-image { width: 100%; height: 500px; }
          .promo-float { display: none; }
        }
      `}</style>
    </section>
  );
};

export default BridalHighlight;

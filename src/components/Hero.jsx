import React from 'react';

const Hero = () => {
  return (
    <section style={{
      width: '100%',
      height: '90vh',
      position: 'relative',
      backgroundColor: 'var(--color-bg)',
      overflow: 'hidden'
    }}>
      
      {/* Full Bleed Editorial Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}>
        <img 
          src="https://loremflickr.com/1920/1080/jewelry,editorial,fashion/all?random=20" 
          alt="Editorial Collection" 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            filter: 'brightness(0.7)' // Darken slightly to make text pop
          }}
        />
      </div>

      {/* Overlapping Editorial Typography */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        padding: '0 2rem',
        textAlign: 'center',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        
        <p className="text-label" style={{ 
          marginBottom: '2rem', 
          color: 'var(--color-primary-text)',
          letterSpacing: '8px' 
        }}>
          LATEST EDITORIAL
        </p>

        <h1 className="vogue-heading" style={{ 
          color: 'var(--color-primary-text)',
          marginBottom: '2rem',
          maxWidth: '1200px'
        }}>
          The Modern Heritage
        </h1>
        
        <button className="btn-primary" style={{
          color: 'var(--color-primary-text)',
          borderBottomColor: 'var(--color-primary-text)',
          fontSize: '0.9rem',
          letterSpacing: '3px'
        }}>
          Discover the Collection
        </button>
      </div>

    </section>
  );
};

export default Hero;

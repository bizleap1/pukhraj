import React, { useState } from 'react';
import { newArrivals } from '../data/products';
import { Heart } from 'lucide-react';

const ProductGrid = () => {
  return (
    <section className="product-grid-section" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ padding: '0 2rem' }}>
        
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="vogue-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-primary-text)' }}>
            Curated Selection
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem'
        }} className="standard-product-grid">
          {newArrivals.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
           <button className="btn-outline">View the Full Edit</button>
        </div>

      </div>

      <style>{`
        .product-grid-section { padding: 8rem 0; }
        @media (max-width: 1024px) { .standard-product-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px) { 
          .standard-product-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; } 
          .product-grid-section { padding: 4rem 0; }
        }
        @media (max-width: 480px) { 
          .standard-product-grid { grid-template-columns: repeat(1, 1fr) !important; } 
        }
      `}</style>
    </section>
  );
};

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div 
      style={{ 
        display: 'flex', 
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', marginBottom: '1.5rem', backgroundColor: 'var(--color-bg-alt)' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', transform: isHovered ? 'scale(1.05)' : 'scale(1)' }} 
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={(e) => { e.preventDefault(); setIsWishlisted(!isWishlisted); }}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <Heart size={20} fill={isWishlisted ? 'var(--color-primary-text)' : 'none'} color={isWishlisted ? 'var(--color-primary-text)' : 'var(--color-primary-text)'} />
        </button>
      </div>

      {/* Product Details */}
      <div style={{ textAlign: 'left' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', color: 'var(--color-primary-text)', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '1px' }}>
          {product.name}
        </h3>
        <p style={{ color: 'var(--color-secondary-text)', fontSize: '0.9rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
          {product.price}
        </p>
        <button className="btn-primary" style={{ width: 'auto' }}>
          Quick Shop
        </button>
      </div>
    </div>
  );
};

export default ProductGrid;

import React from 'react';

const LuxuryButton = ({ children, className = '', ...props }) => {
  return (
    <button 
      className={`px-8 py-3 bg-black/40 text-luxury-white text-sm tracking-[0.2em] font-cinzel 
      border border-gold-border hover:bg-gold-accent hover:text-black hover:luxury-glow 
      transition-all duration-500 uppercase ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default LuxuryButton;

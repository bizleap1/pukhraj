import React from 'react';
import { motion } from 'framer-motion';
import LuxuryButton from './LuxuryButton';

const products = [
  {
    id: 1,
    name: "Royal Kundan Necklace",
    image: "/assets/kundan.png"
  },
  {
    id: 2,
    name: "Polki Diamond Set",
    image: "/assets/polki.png"
  },
  {
    id: 3,
    name: "Emerald Bloom Ring",
    image: "/assets/emerald.png"
  }
];

const SignatureJewels = () => {
  return (
    <section className="relative w-full py-32 bg-dark-900 border-t border-gold-border border-opacity-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-24 text-center"
        >
          <div className="flex items-center justify-center w-full max-w-2xl mb-4">
            <div className="h-[1px] flex-1 bg-gold-border opacity-30"></div>
            <h3 className="text-4xl md:text-5xl font-script text-gold-accent px-8 drop-shadow-sm font-light">
              Our Signature Jewels
            </h3>
            <div className="h-[1px] flex-1 bg-gold-border opacity-30"></div>
          </div>
          <p className="text-luxury-white font-cinzel text-xs tracking-[0.3em] mt-2 opacity-60">
            INDULGE IN ROYAL ELEGANCE
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.2 }}
              className="flex flex-col items-center group"
            >
              
              {/* Image Container with Glow */}
              <div className="relative w-full aspect-square mb-10 cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gold-accent blur-3xl opacity-0 group-hover:opacity-[0.05] transition-opacity duration-1000"></div>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-105 brightness-95 group-hover:brightness-110"
                />
              </div>

              {/* Product Info */}
              <h4 className="text-luxury-white font-cinzel text-lg tracking-widest text-center uppercase mb-6 opacity-90 font-light">
                {product.name}
              </h4>

              {/* Shop Now Button */}
              <LuxuryButton>
                SHOP NOW
              </LuxuryButton>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SignatureJewels;

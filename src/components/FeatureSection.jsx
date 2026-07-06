import React from 'react';
import { motion } from 'framer-motion';
import LuxuryButton from './LuxuryButton';

const FeatureSection = () => {
  return (
    <section className="relative w-full py-32 bg-dark-900 border-t border-gold-border border-opacity-10 overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-gold-accent blur-[200px] opacity-[0.05]"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Left Side: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-start text-left pl-0 md:pl-12"
        >
          
          <h3 className="text-5xl md:text-6xl font-script text-gold-accent mb-8 font-light">
            Luxury & Sensation
          </h3>
          
          <div className="w-16 h-[1px] bg-gold-border opacity-40 mb-10"></div>
          
          <p className="text-luxury-white font-body text-lg leading-loose mb-12 opacity-70 max-w-md">
            Crafted with timeless artistry, every Pukhraj creation celebrates elegance, heritage, and unforgettable beauty. Each piece is a masterpiece of precision and passion.
          </p>
          
          <LuxuryButton>
            LEARN MORE
          </LuxuryButton>

        </motion.div>

        {/* Right Side: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
          className="relative group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gold-accent blur-3xl opacity-0 group-hover:opacity-[0.08] transition-opacity duration-1000"></div>
          <div className="relative border border-gold-border/20 p-4 bg-dark-900">
            <img 
              src="/assets/flatlay.png" 
              alt="Luxury Jewellery Craftsmanship"
              className="w-full h-auto object-cover brightness-95 group-hover:brightness-100 transition-all duration-1000 grayscale-[10%] group-hover:grayscale-0"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default FeatureSection;

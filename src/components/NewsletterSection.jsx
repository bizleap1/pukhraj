import React from 'react';
import { motion } from 'framer-motion';

const NewsletterSection = () => {
  return (
    <section className="relative w-full py-16 md:py-24 bg-dark-900 border-y border-gold-border border-opacity-30 flex justify-center items-center">
      
      {/* Subtle Glow */}
      <div className="absolute inset-0 bg-luxury-gradient opacity-50"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl px-6"
      >
        
        {/* Heading */}
        <div className="flex items-center justify-center w-full mb-4">
          <div className="h-[1px] flex-1 bg-gold-border opacity-50 hidden md:block"></div>
          <h3 className="text-4xl md:text-5xl font-script text-gold-accent px-8 luxury-glow">
            The Art of Jewellery
          </h3>
          <div className="h-[1px] flex-1 bg-gold-border opacity-50 hidden md:block"></div>
        </div>

        {/* Subheading */}
        <p className="text-luxury-white font-body text-lg opacity-80 mb-10">
          Join our exclusive newsletter for the latest in luxury jewellery, collections, and offers.
        </p>

        {/* Form */}
        <form className="flex flex-col sm:flex-row w-full max-w-xl mx-auto border border-gold-border/50 relative group">
          <div className="absolute inset-0 bg-gold-accent blur-xl opacity-0 group-hover:opacity-10 transition-opacity duration-1000 pointer-events-none"></div>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-transparent px-6 py-4 text-sm text-luxury-white tracking-widest font-body focus:outline-none placeholder:text-luxury-muted/70 uppercase relative z-10"
            required
          />
          <button 
            type="submit" 
            className="px-8 py-4 bg-black/40 text-luxury-white text-sm tracking-[0.2em] font-cinzel 
            border-t sm:border-t-0 sm:border-l border-gold-border/50 hover:bg-gold-accent hover:text-black 
            transition-all duration-500 uppercase relative z-10"
          >
            SUBSCRIBE
          </button>
        </form>

      </motion.div>
    </section>
  );
};

export default NewsletterSection;

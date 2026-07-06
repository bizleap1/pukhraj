import React from 'react';
import { motion } from 'framer-motion';

const HeritageSection = () => {
  return (
    <section className="relative w-full py-32 bg-dark-900 border-t border-gold-border border-opacity-10 overflow-hidden flex flex-col items-center">
      
      {/* Subtle Background Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-gold-accent blur-[250px] opacity-[0.03]"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-1 h-12 bg-gold-border opacity-40 mb-8"></div>
          
          <h3 className="text-4xl md:text-5xl font-script text-gold-accent mb-6 font-light">
            Our Heritage
          </h3>
          
          <p className="text-luxury-white font-body text-lg leading-loose mb-12 opacity-70 max-w-2xl">
            For over a century, Pukhraj has been the custodian of royal aesthetics and unparalleled craftsmanship. We traverse the globe to source the rarest gems, transforming them into bespoke masterpieces that transcend time. Our bespoke service invites you to become part of this legacy, crafting a jewel that is distinctly yours.
          </p>

          <button className="text-gold-accent font-cinzel text-xs tracking-[0.3em] uppercase hover:text-luxury-white transition-colors duration-500 flex flex-col items-center gap-2 group">
            DISCOVER BESPOKE
            <div className="w-12 h-[1px] bg-gold-accent group-hover:w-24 group-hover:bg-luxury-white transition-all duration-500"></div>
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default HeritageSection;

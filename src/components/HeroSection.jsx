import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-dark-900 overflow-hidden">
      
      {/* Background Image Container */}
      <div className="absolute top-0 right-0 w-full md:w-4/5 h-full z-0">
        <div className="relative w-full h-full">
          <img 
            src="/assets/hero_model.png" 
            alt="Jewelry that tells your story"
            className="w-full h-full object-cover object-center grayscale-0 brightness-[0.85] contrast-[1.1] saturate-110"
          />
          {/* Gradients to blend image into the dark background smoothly - Lightened as requested */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/40 to-transparent md:bg-gradient-to-r"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 md:via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-transparent to-transparent"></div>
          
          {/* Ambient luxury glow overlay */}
          <div className="absolute inset-0 bg-luxury-gradient opacity-30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gold-accent/5 mix-blend-color"></div>
        </div>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full h-full max-w-[1600px] mx-auto px-4 md:px-20 pt-24 md:pt-32 pb-20 flex flex-col justify-end md:justify-center">
        
        {/* Container for text - Reduced padding to shift text closer to socials */}
        <div className="pl-2 md:pl-6 mt-10 md:mt-20 relative">
          
          {/* Vertical Social Links - Fixed on the left edge of the container */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="absolute left-[-20px] md:left-[-30px] top-1/2 -translate-y-1/2 flex-col items-center gap-20 hidden md:flex"
          >
            <a href="#" className="font-body text-luxury-muted text-[10px] tracking-widest uppercase -rotate-90 hover:text-gold-accent transition-colors origin-center whitespace-nowrap">Facebook</a>
            <a href="#" className="font-body text-luxury-muted text-[10px] tracking-widest uppercase -rotate-90 hover:text-gold-accent transition-colors origin-center whitespace-nowrap">Instagram</a>
            <a href="#" className="font-body text-luxury-muted text-[10px] tracking-widest uppercase -rotate-90 hover:text-gold-accent transition-colors origin-center whitespace-nowrap">Twitter</a>
          </motion.div>

          {/* Massive Serif Text */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 2.2, ease: "easeOut" }}
            className="max-w-4xl pointer-events-none"
          >
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[7rem] font-body text-luxury-white leading-[1.1] font-light drop-shadow-2xl shadow-black">
              Jewelry that tells <br/> your <span className="font-script text-gold-accent font-normal normal-case pr-4 leading-[1] text-6xl sm:text-7xl md:text-[9rem]">story</span>
            </h1>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;

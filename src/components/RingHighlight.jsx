import React from 'react';
import { motion } from 'framer-motion';

const Star = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M12 0C12 6.62742 6.62742 12 0 12C6.62742 12 12 17.3726 12 24C12 17.3726 17.3726 12 24 12C17.3726 12 12 6.62742 12 0Z" 
      fill="currentColor"
    />
  </svg>
);

const RingHighlight = () => {
  return (
    <section className="relative w-full h-screen bg-dark-900 overflow-hidden font-body flex items-center justify-center">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-transparent to-dark-900 z-10 opacity-90 pointer-events-none"></div>
        <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>
        <img 
          src="/assets/ring_on_hand.png" 
          alt="Elegant hand wearing a rose gold ring"
          className="w-full h-full object-cover object-center scale-105"
        />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-20 w-full max-w-7xl mx-auto h-full px-8 md:px-16 flex flex-col justify-between py-32 pointer-events-none">
        
        {/* Top Section */}
        <div className="flex justify-between items-start w-full">
          {/* Typography Headline */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col"
          >
            <h2 className="text-luxury-white/90 font-cinzel text-4xl md:text-6xl tracking-[0.2em] font-light leading-none">
              Timeless
            </h2>
            <div className="flex items-center gap-6 mt-3">
              <span className="text-luxury-white/80 font-cinzel text-3xl md:text-5xl tracking-[0.3em] font-light uppercase">
                BEAUTY
              </span>
              <div className="flex flex-col">
                <span className="text-gold-accent font-script text-2xl md:text-4xl -mt-4 transform -rotate-3 opacity-90">
                  on your
                </span>
                <span className="text-luxury-white/90 font-cinzel text-xl md:text-3xl tracking-[0.3em] font-light mt-1">
                  HAND
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side Minimal Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
          className="absolute right-8 md:right-32 top-[45%] flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-luxury-white/20"></div>
            <p className="text-luxury-white/60 text-[10px] md:text-xs tracking-[0.3em] uppercase font-light">
              Brilliant Center Stone
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-luxury-white/20"></div>
            <p className="text-luxury-white/60 text-[10px] md:text-xs tracking-[0.3em] uppercase font-light">
              Halo Detailing
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-luxury-white/20"></div>
            <p className="text-luxury-white/60 text-[10px] md:text-xs tracking-[0.3em] uppercase font-light">
              Premium Rose-Gold
            </p>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="flex justify-between items-end w-full">
          {/* Bottom Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
            className="flex items-stretch gap-5"
          >
            <div className="w-[1px] bg-gold-accent/30 h-auto"></div>
            <div className="flex flex-col justify-center gap-1">
              <p className="text-luxury-white/50 text-[10px] md:text-xs tracking-[0.2em] uppercase font-light">Not just a <span className="text-luxury-white/90">Ring</span></p>
              <p className="text-luxury-white/50 text-[10px] md:text-xs tracking-[0.2em] uppercase font-light">a <span className="text-luxury-white/90">Memory</span></p>
              <p className="text-luxury-white/50 text-[10px] md:text-xs tracking-[0.2em] uppercase font-light">you can Wear</p>
            </div>
          </motion.div>

          {/* Bottom Right Text */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
            className="flex flex-col items-end gap-3 max-w-xs text-right"
          >
            <p className="text-luxury-white/50 text-xs md:text-sm tracking-[0.1em] font-light leading-relaxed">
              Make every gesture more graceful with a design that blends timeless beauty and modern sophistication.
            </p>
          </motion.div>
        </div>

      </div>

    </section>
  );
};

export default RingHighlight;

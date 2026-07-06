import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (e.g., waiting for fonts/images to load)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-dark-900 bg-noise overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-luxury-gradient opacity-60"></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-5xl font-cinzel tracking-[0.3em] text-gold-accent font-semibold luxury-glow">
              PUKHRAJ
            </h1>
            <p className="text-[10px] tracking-[0.5em] text-luxury-white mt-4 font-cinzel opacity-80">
              JEWELLERY
            </p>
            
            {/* Loading line animation */}
            <div className="w-32 h-[1px] bg-dark-700 mt-10 overflow-hidden relative">
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="absolute top-0 left-0 w-full h-full bg-gold-accent opacity-50"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;

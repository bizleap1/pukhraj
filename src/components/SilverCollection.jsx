import React from 'react';
import { motion } from 'framer-motion';

const SilverCollection = () => {
  return (
    <section className="relative w-full h-[100vh] bg-dark-900 overflow-hidden flex items-center">
      
      {/* Left Side: Typography & Contact Info */}
      <div className="w-full md:w-[40%] flex flex-col justify-center items-start px-10 md:px-20 z-20 relative bg-dark-900 pointer-events-none">
        
        {/* Logo / Monogram */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <h2 className="font-script text-6xl md:text-7xl text-luxury-white tracking-widest leading-none">
            P<span className="text-4xl">j</span>
          </h2>
        </motion.div>

        {/* Collection Title */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-sm"
        >
          <div className="w-full h-[1px] bg-luxury-white/20 mb-8"></div>
          
          <h3 className="font-body text-5xl md:text-6xl text-luxury-white tracking-widest mb-4 font-light">
            2025
          </h3>
          <p className="font-cinzel text-luxury-white text-base md:text-lg tracking-[0.2em] uppercase mb-8">
            Silver Collection
          </p>
          
          <div className="w-full h-[1px] bg-luxury-white/20 mb-10"></div>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col gap-5 w-full max-w-sm text-left"
        >
          <div>
            <p className="font-cinzel text-luxury-muted text-[9px] tracking-widest uppercase mb-1">Contact Info :</p>
            <p className="font-body text-luxury-white text-sm tracking-widest">0843082982</p>
          </div>
          <div>
            <p className="font-cinzel text-luxury-muted text-[9px] tracking-widest uppercase mb-1">Email :</p>
            <p className="font-body text-luxury-white text-xs tracking-wider">SALES@PUKHRAJJEWELLERS.COM</p>
          </div>
          <div>
            <p className="font-cinzel text-luxury-muted text-[9px] tracking-widest uppercase mb-1">Location :</p>
            <p className="font-body text-luxury-white text-xs tracking-wider leading-relaxed">
              PUKHRAJ JEWELLERS<br/>BASED IN<br/>( GRAND BUSINESS PARK )
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Foolproof Curved Flex Layout */}
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute right-0 top-[-5%] w-[60%] h-[110%] rounded-l-[100vw] overflow-hidden border-l-[1px] border-luxury-white/20 bg-dark-900 z-10 hidden md:block"
      >
        <div className="w-full h-full flex flex-col relative">
          
          {/* Slice 1 (Top) */}
          <div className="flex-1 w-full overflow-hidden group bg-dark-900">
            <img 
              src="/assets/silver_ring_1.png" 
              alt="Silver Ring 1" 
              className="w-full h-full object-cover object-center grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-transform duration-1000"
            />
          </div>

          {/* Slice 2 (Middle) */}
          <div className="flex-1 w-full overflow-hidden group bg-dark-900">
            <img 
              src="/assets/silver_ring_2.png" 
              alt="Silver Ring 2" 
              className="w-full h-full object-cover object-center grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-transform duration-1000"
            />
          </div>

          {/* Slice 3 (Bottom) */}
          <div className="flex-1 w-full overflow-hidden group bg-dark-900">
            <img 
              src="/assets/silver_ring_3.png" 
              alt="Silver Ring 3" 
              className="w-full h-full object-cover object-[center_30%] grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-transform duration-1000"
            />
          </div>

          {/* Radial Divider 1 (Top) */}
          <div className="absolute top-[33.33%] left-0 w-[150%] h-[14px] bg-dark-900 origin-left rotate-[12deg] -translate-y-1/2 pointer-events-none"></div>

          {/* Radial Divider 2 (Bottom) */}
          <div className="absolute top-[66.66%] left-0 w-[150%] h-[14px] bg-dark-900 origin-left -rotate-[12deg] -translate-y-1/2 pointer-events-none"></div>

        </div>
      </motion.div>

    </section>
  );
};

export default SilverCollection;

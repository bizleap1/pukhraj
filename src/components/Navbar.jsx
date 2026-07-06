import React, { useState } from 'react';
import { ShoppingBag, Diamond, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full absolute top-0 z-50 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Left Side: Vector Logo */}
          <div className="flex items-center cursor-pointer text-gold-accent hover:text-luxury-white transition-colors duration-700 z-50">
            <Diamond size={36} strokeWidth={0.75} />
          </div>

          {/* Right Side: Links & Cart */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-8 text-sm tracking-widest font-body text-luxury-muted uppercase">
              <a href="#" className="hover:text-gold-accent transition-colors relative pb-1">
                Home
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent"></span>
              </a>
              <a href="#" className="hover:text-gold-accent transition-colors">About</a>
              <a href="#" className="hover:text-gold-accent transition-colors">Collections</a>
              <a href="#" className="hover:text-gold-accent transition-colors">Shop</a>
              <a href="#" className="hover:text-gold-accent transition-colors">Contact</a>
            </div>
            
            <button className="text-luxury-white hover:text-gold-accent transition-colors ml-4 pl-8 border-l border-gold-border/30">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Mobile Menu Icons */}
          <div className="md:hidden flex items-center space-x-6 z-50">
            <button className="text-luxury-white hover:text-gold-accent transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </button>
            <button 
              className="text-luxury-white hover:text-gold-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>

        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-dark-900 flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 bg-luxury-gradient opacity-50 mix-blend-overlay"></div>
            <div className="relative z-10 flex flex-col items-center space-y-8 text-xl tracking-widest font-cinzel text-luxury-white uppercase">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-accent transition-colors">Home</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-accent transition-colors">About</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-accent transition-colors">Collections</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-accent transition-colors">Shop</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-accent transition-colors">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

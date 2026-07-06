import React from 'react';
import { motion } from 'framer-motion';

const StorySection = () => {
  return (
    <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="container">
        
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          textAlign: 'center' 
        }}>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-label" style={{ marginBottom: '2rem' }}>Our Heritage</p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '2.5rem', lineHeight: 1.2 }}>
              Preserving traditional artistry <br/>
              through modern restraint.
            </h2>
            <p style={{ color: 'var(--color-secondary-text)', marginBottom: '4rem', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 300 }}>
              Pukhraj was founded on a simple principle: true luxury requires no excess. We work exclusively with master artisans to create jewelry that speaks softly but resonates deeply. Every curve and setting is designed with rigorous minimalism.
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.2rem' }}>22K</p>
                <p className="text-label">Pure Gold</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.2rem' }}>100%</p>
                <p className="text-label">Handcrafted</p>
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.2rem' }}>40+</p>
                <p className="text-label">Artisans</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default StorySection;

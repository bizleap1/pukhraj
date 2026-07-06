import React from 'react';
import { motion } from 'framer-motion';

const Lookbook = () => {
  return (
    <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="text-label" style={{ marginBottom: '1rem' }}>Lookbook 2026</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>The Daily Archive</h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '1.5rem'
        }} className="lookbook-grid-min">
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{ aspectRatio: '3/4', backgroundColor: 'var(--color-bg-alt)' }}
          >
            <img src="https://loremflickr.com/800/1000/jewelry,editorial/all?random=120" alt="Lookbook 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ aspectRatio: '3/4', backgroundColor: 'var(--color-bg-alt)' }}
          >
            <img src="https://loremflickr.com/800/1000/jewelry,model/all?random=121" alt="Lookbook 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ aspectRatio: '3/4', backgroundColor: 'var(--color-bg-alt)' }}
          >
            <img src="https://loremflickr.com/800/1000/jewelry,gold/all?random=122" alt="Lookbook 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>

        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button className="btn-outline">View Full Gallery</button>
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .lookbook-grid-min { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .lookbook-grid-min { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Lookbook;

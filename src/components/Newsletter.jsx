import React from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  return (
    <section style={{ padding: '6rem 0', backgroundColor: 'var(--color-champagne)' }}>
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-dark)' }}>Join the Pukhraj Circle</h2>
          <p style={{ color: 'var(--color-secondary-text)', marginBottom: '3rem', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Receive early access to new collections, bridal edits, and exclusive jewellery stories.
          </p>

          <form style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email Address" 
              style={{
                flex: '1 1 300px',
                padding: '1rem 1.5rem',
                border: '1px solid rgba(185, 151, 91, 0.5)',
                backgroundColor: 'transparent',
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem',
                outline: 'none',
                color: 'var(--color-dark)'
              }}
              required
            />
            <button type="submit" className="btn-primary" style={{ flex: '0 1 auto' }}>
              Subscribe
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;

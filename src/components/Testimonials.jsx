import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    text: "Every piece feels personal, timeless, and beautifully crafted.",
    author: "Anjali M.",
    role: "Bride"
  },
  {
    id: 2,
    text: "The craftsmanship is unparalleled. It truly feels like a royal heirloom.",
    author: "Priya S.",
    role: "Collector"
  },
  {
    id: 3,
    text: "A seamless luxury experience from selection to delivery.",
    author: "Rohan K.",
    role: "Client"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section" style={{ backgroundColor: 'var(--color-dark)', color: 'white' }}>
      <div className="container" style={{ textAlign: 'center', padding: '0 2rem' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            {[1,2,3,4,5].map(i => (
              <span key={i} style={{ color: 'var(--color-gold)', fontSize: '1.2rem' }}>★</span>
            ))}
          </div>
          <h2 style={{ 
            fontSize: 'clamp(1.5rem, 4vw, 3rem)', 
            fontStyle: 'italic', 
            fontWeight: 400,
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.4
          }}>
            "{testimonials[0].text}"
          </h2>
          <div style={{ marginTop: '2rem' }}>
            <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', color: 'var(--color-gold)' }}>{testimonials[0].author}</p>
          </div>
        </motion.div>

      </div>
      <style>{`
        .testimonials-section { padding: 8rem 0; }
        @media (max-width: 768px) {
          .testimonials-section { padding: 4rem 0; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;

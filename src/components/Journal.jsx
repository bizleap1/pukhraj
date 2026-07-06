import React from 'react';
import { motion } from 'framer-motion';

const journalPosts = [
  {
    id: 1,
    title: "The Anatomy of a Perfect Setting",
    category: "Design",
    date: "Oct 12, 2026"
  },
  {
    id: 2,
    title: "Sourcing Ethical Diamonds",
    category: "Sustainability",
    date: "Sep 28, 2026"
  },
  {
    id: 3,
    title: "A Guide to Minimalist Layering",
    category: "Style",
    date: "Sep 15, 2026"
  }
];

const Journal = () => {
  return (
    <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p className="text-label" style={{ marginBottom: '1rem' }}>Read</p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>The Journal</h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '3rem'
        }} className="journal-grid-min">
          {journalPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ aspectRatio: '1/1', backgroundColor: 'var(--color-bg)', marginBottom: '1.5rem', overflow: 'hidden' }}>
                 <img src={`https://loremflickr.com/600/600/jewelry,article/all?random=${200 + index}`} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <p className="text-label" style={{ marginBottom: '0.8rem' }}>{post.category}</p>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', lineHeight: 1.4 }}>{post.title}</h3>
              <p style={{ color: 'var(--color-secondary-text)', fontSize: '0.8rem' }}>{post.date}</p>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .journal-grid-min { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .journal-grid-min { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Journal;

import React from 'react';
import { ShieldCheck, Truck, Sparkles, Lock } from 'lucide-react';

const services = [
  { icon: ShieldCheck, title: "Certified Jewellery", desc: "100% Authentic" },
  { icon: Truck, title: "Free Insured Shipping", desc: "Across the globe" },
  { icon: Sparkles, title: "Lifetime Polishing", desc: "Keep it shining" },
  { icon: Lock, title: "Secure Checkout", desc: "Safe & trusted" }
];

const Services = () => {
  return (
    <section style={{ padding: '5rem 0', borderTop: '1px solid rgba(185, 151, 91, 0.2)', backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '3rem',
          textAlign: 'center'
        }}>
          {services.map((service, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ color: 'var(--color-gold)', marginBottom: '1.5rem' }}>
                <service.icon size={36} strokeWidth={1} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-sans)', fontWeight: 500, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{service.title}</h3>
              <p style={{ color: 'var(--color-secondary-text)', fontSize: '0.9rem' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

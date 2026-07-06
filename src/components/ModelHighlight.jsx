import React from 'react';
import { motion } from 'framer-motion';

  const features = [
    {
      id: 1,
      title: "Metal Colour",
      desc: (
        <span className="flex items-center gap-2 justify-end">
          ROSE <span className="w-2.5 h-2.5 rounded-full bg-[#E5B5A6] shadow-[0_0_5px_rgba(229,181,166,0.5)]"></span>
        </span>
      ),
      position: 'top-[20%] left-[5%]',
      align: 'items-end text-right',
      delay: 0.5
    },
    {
      id: 2,
      title: "Diamond Weight",
      desc: "4.20 CT",
      position: 'top-[20%] right-[5%]',
      align: 'items-start text-left',
      delay: 0.7
    },
    {
      id: 3,
      title: "Diamond Quality",
      desc: "SI IJ",
      position: 'bottom-[25%] left-[5%]',
      align: 'items-end text-right',
      delay: 0.9
    },
    {
      id: 4,
      title: (
        <span className="text-yellow-500">metal : GOLD</span>
      ),
      desc: (
        <span className="text-yellow-500">18KT</span>
      ),
      position: 'bottom-[25%] right-[5%]',
      align: 'items-start text-left',
      delay: 1.1
    }
  ];

const ModelHighlight = () => {
  return (
    <section className="relative w-full py-32 bg-dark-900 border-y border-gold-border border-opacity-10 overflow-hidden flex flex-col items-center justify-center min-h-screen">
      
      {/* Title */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="absolute top-16 z-20 text-center w-full"
      >
        <h3 className="text-4xl md:text-5xl font-script text-gold-accent mb-2 font-light">
          The Masterpiece
        </h3>
        <p className="text-luxury-white font-cinzel text-[10px] md:text-xs tracking-[0.4em] uppercase opacity-70">
          PERFECTION IN EVERY DETAIL
        </p>
      </motion.div>

      {/* Center Image Container with CSS Masking to blend black background */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-sm md:max-w-2xl aspect-square mt-24 md:mt-10"
      >
        {/* Radial mask to blend edges smoothly into #050505 */}
        <div 
          className="absolute inset-0 z-10 pointer-events-none" 
          style={{
            background: 'radial-gradient(circle at center, transparent 30%, #050505 70%)'
          }}
        ></div>
        {/* mix-blend-screen completely removes pure black background from the generated image */}
        <img 
          src="/assets/model_highlight.png" 
          alt="Model wearing luxury jewellery"
          className="w-full h-full object-cover mix-blend-screen contrast-125 saturate-110"
        />
        
        {/* Subtle center glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-gold-accent blur-[150px] opacity-[0.08] -z-10 pointer-events-none"></div>
      </motion.div>

      {/* Straight Horizontal Arrow Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 hidden md:block">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#C9A46A" />
          </marker>
        </defs>

        {/* Top Left Line */}
        <line x1="18%" y1="58%" x2="42%" y2="58%" stroke="#C9A46A" strokeWidth="1.5" markerEnd="url(#arrow)" />
        {/* Top Right Line */}
        <line x1="82%" y1="58%" x2="58%" y2="58%" stroke="#C9A46A" strokeWidth="1.5" markerEnd="url(#arrow)" />
      </svg>

      {/* Circular Features Orbiting the Model */}
      <div className="absolute inset-0 w-full max-w-7xl mx-auto h-full pointer-events-none hidden md:block z-30">
        {features.map((feature, index) => {
          // Calculate the Y position to perfectly align with the straight horizontal lines
          let verticalPos = "";
          if (index === 0 || index === 1) verticalPos = "top-[58%]"; 
          if (index === 2 || index === 3) verticalPos = "top-[76%]"; 
          
          let horizontalPos = (index === 0 || index === 2) ? "left-[5%]" : "right-[5%]";
          let alignment = (index === 0 || index === 2) ? "items-start text-left" : "items-end text-right";

          return (
            <motion.div 
              key={feature.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: feature.delay }}
              className={`absolute ${verticalPos} ${horizontalPos} flex flex-col ${alignment} w-64 -translate-y-1/2`}
            >
              <h4 className="font-body font-light text-luxury-white text-lg tracking-widest mb-1 drop-shadow-md">
                {feature.title}
              </h4>
              <p className="font-body font-light text-luxury-white text-sm tracking-widest">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default ModelHighlight;

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Industries.css';

const industries = [
  'Handicrafts & Garment',
  'Logistics',
  'Textile Sector',
  'Engineering',
  'Automobile',
  'Laboratories',
  'Stone & Marble',
  'Electronics & IT',
  'Paper Industry',
  'Warehouse',
];

const Industries = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="industries-section" ref={ref}>
      <div className="container">
        <motion.h3
          className="industries-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Built for every industrial ambition.
        </motion.h3>
      </div>

      <div className="marquee-container">
        <div className="marquee">
          {[...industries, ...industries].map((ind, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot">◆</span>
              {ind}
            </span>
          ))}
        </div>
      </div>

      {/* Reverse direction marquee */}
      <div className="marquee-container reverse">
        <div className="marquee marquee-reverse">
          {[...industries, ...industries].reverse().map((ind, i) => (
            <span key={i} className="marquee-item marquee-item-outline">
              <span className="marquee-dot">◇</span>
              {ind}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import './StatsBar.css';

const stats = [
  { value: 41, suffix: '', label: 'INDUSTRIAL PLOTS', icon: '◆' },
  { value: 15, suffix: 'M', label: 'WIDE TP ROAD', icon: '━' },
  { value: 8, suffix: '', label: 'SECTORS SUPPORTED', icon: '◈' },
  { value: 100, suffix: '%', label: 'N.A. APPROVED', icon: '✓' },
];

const AnimatedCounter = ({ target, suffix, inView }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(start + (target - start) * eased);
      
      setCount(current);

      if (progress < 1) {
        countRef.current = requestAnimationFrame(animate);
      }
    };

    countRef.current = requestAnimationFrame(animate);
    return () => {
      if (countRef.current) cancelAnimationFrame(countRef.current);
    };
  }, [inView, target]);

  return (
    <span className="stat-value">
      {count}{suffix}
    </span>
  );
};

const StatsBar = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <div className="stats-bar" ref={ref}>
      <div className="container stats-container">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-item"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            <span className="stat-icon">{stat.icon}</span>
            <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={inView} />
            <span className="stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;

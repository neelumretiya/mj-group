import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Shirt, Wrench, Car, Warehouse, FlaskConical,
  Cpu, Gem, FileStack, ArrowUpRight
} from 'lucide-react';
import './Services.css';

const sectors = [
  {
    icon: Shirt,
    title: 'Textile & Garment',
    desc: 'Perfect for weaving, dyeing, printing, and garment manufacturing units in Surat\'s textile hub.',
  },
  {
    icon: Wrench,
    title: 'Engineering & Ancillary',
    desc: 'Ideal for precision engineering, fabrication, and ancillary manufacturing operations.',
  },
  {
    icon: Car,
    title: 'Automobile Service',
    desc: 'Suited for automobile service centers, spare parts, and vehicle maintenance workshops.',
  },
  {
    icon: Warehouse,
    title: 'Warehouse & Logistics',
    desc: 'Strategic highway-adjacent plots for large-scale warehousing and distribution centers.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratories',
    desc: 'Clean, approved plots for testing labs, research facilities, and quality control centers.',
  },
  {
    icon: Cpu,
    title: 'Electronics & IT',
    desc: 'Modern plots for electronics assembly, IT services, and technology-based operations.',
  },
  {
    icon: Gem,
    title: 'Stone, Marble & Granite',
    desc: 'Heavy-duty plots designed for stone cutting, polishing, and marble processing units.',
  },
  {
    icon: FileStack,
    title: 'Paper Industry',
    desc: 'Dedicated space for paper manufacturing, packaging, and printing operations.',
  },
];

const Services = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="services-section grid-bg" ref={ref}>
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">SECTORS</span>
          <h2 className="section-title">
            Tailored for every <span style={{ color: 'var(--accent)' }}>industry</span>.
          </h2>
          <p className="section-subtitle">
            From textiles to technology — our plots are designed to support diverse industrial operations
            with purpose-built infrastructure.
          </p>
        </motion.div>

        <div className="services-grid">
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <div className="service-card-inner">
                <div className="service-icon">
                  <sector.icon size={28} strokeWidth={1.5} />
                </div>
                <h4 className="service-title">{sector.title}</h4>
                <p className="service-desc">{sector.desc}</p>
                <button
                  className="service-link"
                  onClick={() => document.getElementById('masterplan')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Plots <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="service-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

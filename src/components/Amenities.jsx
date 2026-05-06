import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Map, CheckCircle, Droplets, Shield, FileText, Building, CircleDot } from 'lucide-react';
import './Amenities.css';

const amenities = [
  { icon: Map, title: 'RCC Roads', desc: 'Durable reinforced concrete internal roads designed for heavy industrial vehicle movement.' },
  { icon: Building, title: 'C.O.P. Common Plot', desc: 'Dedicated common plot for shared utilities, green space, and community infrastructure.' },
  { icon: Droplets, title: 'Drainage Network', desc: 'Comprehensive drainage line laid across the entire park for efficient water management.' },
  { icon: Shield, title: 'Title Clear', desc: 'Clean, verified legal title with all documentation — fully transparent and hassle-free.' },
  { icon: FileText, title: 'N.A. Plan Approved', desc: 'Fully approved Non-Agricultural plan — ready for immediate construction and setup.' },
  { icon: CircleDot, title: 'Borewell Facility', desc: 'On-site borewell for reliable water supply to meet industrial and operational needs.' },
];

const Amenities = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="amenities" className="amenities-section grid-bg" ref={ref}>
      <div className="container">
        <motion.div
          className="amenities-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">AMENITIES</span>
          <h2 className="section-title">
            Infrastructure that works <span style={{ color: 'var(--accent)' }}>from day one</span>.
          </h2>
          <p className="section-subtitle">
            Every plot comes with ready-to-use infrastructure — no additional investment needed to get started.
          </p>
        </motion.div>

        <div className="amenities-grid">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              className="amenity-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <div className="amenity-icon-wrapper">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <h4 className="amenity-title">{item.title}</h4>
              <p className="amenity-desc">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;

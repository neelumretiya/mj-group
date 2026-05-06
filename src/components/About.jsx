import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, FileText, Map, Droplets, Shield, Building } from 'lucide-react';
import './About.css';

const features = [
  { icon: CheckCircle, text: 'Title Clear' },
  { icon: FileText, text: 'N.A. Plan Pass' },
  { icon: Map, text: 'RCC Roads' },
  { icon: Droplets, text: 'Drainage Line' },
  { icon: Shield, text: 'Borewell Ready' },
  { icon: Building, text: 'C.O.P. Common Plot' },
];

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="about-section grid-bg" ref={ref}>
      <div className="container about-grid">
        {/* Text Content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">ABOUT THE PROJECT</span>
          <h2 className="about-heading">
            An investor-grade industrial park,
            <span className="heading-accent"> engineered for scale.</span>
          </h2>
          <p className="about-desc">
            Vardham Industrial Logistic Park is a planned multi-industrial unit located at
            TP-59 (Sachin), FP-175 on the Sachin-Udhna Main Road — one of Surat's fastest-growing
            industrial corridors. Designed for textile, warehousing, engineering and logistics
            businesses, the park offers ready-to-build plots with title clear documentation
            and N.A. plan approval.
          </p>

          <div className="about-features">
            {features.map((item, i) => (
              <motion.div
                key={i}
                className="about-feature"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              >
                <div className="feature-icon-wrapper">
                  <item.icon size={20} />
                </div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="about-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <button
              className="btn-primary"
              onClick={() => document.getElementById('masterplan')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Plot Map
            </button>
          </motion.div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-image-container">
            <img src="/hero-bg.png" alt="Vardham Industrial Park aerial view" className="about-img" />
            <div className="about-image-border" />
          </div>
          {/* Floating badge */}
          <motion.div
            className="about-badge glass-panel"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="badge-value">TP-59</span>
            <span className="badge-label">Sachin, Surat</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

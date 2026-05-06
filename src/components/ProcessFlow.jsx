import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Search, MessageCircle, MapPin, FileCheck } from 'lucide-react';
import './ProcessFlow.css';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Explore',
    desc: 'Browse available plots, sectors, and infrastructure details on our interactive map.',
  },
  {
    icon: MessageCircle,
    number: '02',
    title: 'Enquire',
    desc: 'Reach us via WhatsApp or the enquiry form — we respond within minutes.',
  },
  {
    icon: MapPin,
    number: '03',
    title: 'Visit',
    desc: 'Schedule a guided site visit to see the park, roads, and plot locations firsthand.',
  },
  {
    icon: FileCheck,
    number: '04',
    title: 'Invest',
    desc: 'Secure your plot with clear title documentation and N.A. plan approval.',
  },
];

const ProcessFlow = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="process-section" ref={ref}>
      <div className="container">
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">HOW IT WORKS</span>
          <h2 className="section-title">
            Four steps to your <span style={{ color: 'var(--accent)' }}>industrial plot</span>.
          </h2>
        </motion.div>

        <div className="process-grid">
          {/* Connecting Line */}
          <div className="process-line">
            <motion.div
              className="process-line-fill"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="process-step"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.15,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <div className="process-number-ring">
                <span className="process-number">{step.number}</span>
                <div className="process-pulse" />
              </div>
              <div className="process-icon">
                <step.icon size={24} strokeWidth={1.5} />
              </div>
              <h4 className="process-title">{step.title}</h4>
              <p className="process-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;

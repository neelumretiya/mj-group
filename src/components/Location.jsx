import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Truck, Train, Plane } from 'lucide-react';
import './Location.css';

const proximities = [
  { icon: Truck, label: 'Udhna-Sachin Highway', distance: 'Direct Access', highlight: true },
  { icon: Train, label: 'Surat Railway Station', distance: '12 km' },
  { icon: Plane, label: 'Surat Airport', distance: '18 km' },
  { icon: MapPin, label: 'Sachin GIDC', distance: '3 km' },
  { icon: Clock, label: 'Surat Ring Road', distance: '5 km' },
  { icon: MapPin, label: 'National Highway', distance: '8 km' },
];

const Location = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="location" className="location-section grid-bg" ref={ref}>
      <div className="container">
        <motion.div
          className="location-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">LOCATION</span>
          <h2 className="section-title">
            Strategically positioned on <span style={{ color: 'var(--accent)' }}>Udhna-Sachin Highway</span>.
          </h2>
        </motion.div>

        <div className="location-grid">
          {/* Proximity Details */}
          <motion.div
            className="location-details"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="location-intro">
              Located at TP-59 (Sachin), FP-175 on the Sachin-Udhna Main Road — one of Surat's
              most connected industrial corridors with direct highway access.
            </p>

            <a 
              href="https://maps.app.goo.gl/uow4STWKPWVLV5Xx8?g_st=iwb" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-outline"
              style={{ display: 'inline-flex', marginBottom: '2rem' }}
            >
              <MapPin size={18} />
              Get Directions
            </a>

            <div className="proximity-list">
              {proximities.map((item, i) => (
                <motion.div
                  key={i}
                  className={`proximity-item ${item.highlight ? 'highlighted' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                >
                  <div className="proximity-icon">
                    <item.icon size={20} strokeWidth={1.5} />
                  </div>
                  <div className="proximity-info">
                    <span className="proximity-label">{item.label}</span>
                    <span className="proximity-distance">{item.distance}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            className="location-map-wrapper"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="map-embed-container">
              <iframe
                src="https://maps.google.com/maps?q=Vardham+industrial+park,+58,+Surat+-+Navsari+Rd,+Asma+Nagar,+Green+Park+Society,+Udhana,+Surat,+Un,+Gujarat+394210&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vardham Industrial Park Location"
              />
            </div>
            <a 
              href="https://maps.app.goo.gl/uow4STWKPWVLV5Xx8?g_st=iwb" 
              target="_blank" 
              rel="noopener noreferrer"
              className="map-overlay-badge glass-panel"
              style={{ textDecoration: 'none', transition: 'all 0.3s ease' }}
            >
              <MapPin size={18} className="map-badge-icon" />
              <span>Open in Google Maps ↗</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;

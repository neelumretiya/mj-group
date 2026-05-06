import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer-section" ref={ref}>
      {/* Orange accent line */}
      <div className="footer-accent-line" />

      <div className="container">
        <motion.div
          className="footer-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-mark">MJ</span>
              <div>
                <h3 className="footer-brand-name">Vardham Industrial<br />Logistic Park</h3>
                <p className="footer-brand-tag">by MJ Group</p>
              </div>
            </div>
            <p className="footer-brand-desc">
              Redefining industrial real estate in Surat with premium plots,
              world-class infrastructure, and strategic highway connectivity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <div className="footer-links">
              <button onClick={() => scrollTo('hero')}>Home</button>
              <button onClick={() => scrollTo('about')}>About</button>
              <button onClick={() => scrollTo('masterplan')}>Plot Map</button>
              <button onClick={() => scrollTo('services')}>Sectors</button>
              <button onClick={() => scrollTo('amenities')}>Amenities</button>
              <button onClick={() => scrollTo('location')}>Location</button>
              <button onClick={() => scrollTo('contact')}>Contact</button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <h4 className="footer-col-title">Get in Touch</h4>
            <div className="footer-contact-list">
              <a href="tel:+919316572602" className="footer-contact-item">
                <Phone size={16} />
                <span>+91 93165 72602</span>
              </a>
              <a href="tel:+919909919900" className="footer-contact-item">
                <Phone size={16} />
                <span>+91 99099 19900</span>
              </a>
              <a href="mailto:mjgroup83000@gmail.com" className="footer-contact-item">
                <Mail size={16} />
                <span>mjgroup83000@gmail.com</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>TP-59, Sachin, Surat, Gujarat</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Vardham Industrial Logistic Park by MJ Group. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#privacy" className="footer-bottom-link">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

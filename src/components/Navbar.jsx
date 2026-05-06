import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Phone } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'masterplan', label: 'Plots' },
  { id: 'services', label: 'Sectors' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navLinks.map(l => l.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar-container container">
          {/* Logo */}
          <button className="navbar-logo" onClick={() => scrollTo('hero')}>
            <span className="logo-mark">MJ</span>
            <div className="logo-text">
              <span className="logo-title">VARDHAM</span>
              <span className="logo-sub">INDUSTRIAL PARK</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="navbar-desktop">
            <div className="navbar-links">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => scrollTo(link.id)}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div className="nav-indicator" layoutId="nav-indicator" />
                  )}
                </button>
              ))}
            </div>

            <div className="navbar-actions">
              <button className="btn-brochure" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('openBrochureModal')); }}>
                <Download size={16} />
                Brochure
              </button>
              <button className="navbar-cta" onClick={() => scrollTo('contact')}>
                <Phone size={16} />
                ENQUIRE NOW
              </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mobile-menu-content">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.id}
                    className="mobile-link"
                    onClick={() => scrollTo(link.id)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <span className="mobile-link-index">0{i + 1}</span>
                    {link.label}
                  </motion.button>
                ))}

                <div className="mobile-actions">
                  <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); window.dispatchEvent(new Event('openBrochureModal')); }}>
                    <Download size={18} />
                    Download Brochure
                  </button>
                  <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => scrollTo('contact')}>
                    <Phone size={18} />
                    ENQUIRE NOW
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

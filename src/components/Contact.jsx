import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, ArrowRight, Download, MessageCircle, X, FileDown } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Not sure yet',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  // Brochure gate state
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [brochureForm, setBrochureForm] = useState({ name: '', phone: '' });
  const [brochureSubmitting, setBrochureSubmitting] = useState(false);
  const [brochureDone, setBrochureDone] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Get reCAPTCHA token if available
      let recaptchaToken = '';
      if (window.grecaptcha) {
        try { recaptchaToken = await window.grecaptcha.execute('YOUR_SITE_KEY', { action: 'contact_form' }); } catch (e) {}
      }
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          interest: formData.interest,
          message: formData.message,
          source: 'contact_form',
          recaptchaToken,
        }),
      });
    } catch (err) {
      console.warn('Could not save inquiry to server:', err);
    }
    const waNumber = '919316572602';
    const text = `Hello, I'm inquiring from the Vardham Industrial Park website.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nInterest: ${formData.interest}\nMessage: ${formData.message}`;
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  // Brochure gate handlers
  const handleBrochureChange = (e) => {
    setBrochureForm({ ...brochureForm, [e.target.name]: e.target.value });
  };

  const handleBrochureSubmit = async (e) => {
    e.preventDefault();
    setBrochureSubmitting(true);
    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: brochureForm.name,
          phone: brochureForm.phone,
          source: 'brochure_download',
          interest: 'Brochure Download',
        }),
      });
    } catch (err) {
      console.warn('Could not save to server:', err);
    }
    setBrochureDone(true);
    // Trigger actual download
    const link = document.createElement('a');
    link.href = '/brochure.pdf';
    link.download = 'Vardham-Industrial-Park-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setBrochureSubmitting(false);
    setTimeout(() => {
      setShowBrochureModal(false);
      setBrochureDone(false);
      setBrochureForm({ name: '', phone: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="contact-section grid-bg" ref={ref}>
      <div className="container contact-grid">
        {/* Left Column */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">CONTACT</span>
          <h2 className="contact-heading">
            Let's talk <span style={{ color: 'var(--accent)' }}>plots</span>.
          </h2>
          <p className="contact-subtext">
            Reach our team directly via call or WhatsApp — we'll walk you through
            availability, pricing, and site visits.
          </p>

          <div className="contact-numbers">
            <a href="tel:+919316572602" className="phone-link">
              <div className="phone-icon-wrapper">
                <Phone size={18} />
              </div>
              <div className="phone-details">
                <span className="phone-number">+91 93165 72602</span>
                <span className="phone-type">Call + WhatsApp</span>
              </div>
            </a>
            <a href="tel:+919909919900" className="phone-link">
              <div className="phone-icon-wrapper">
                <Phone size={18} />
              </div>
              <div className="phone-details">
                <span className="phone-number">+91 99099 19900</span>
                <span className="phone-type">Call + WhatsApp</span>
              </div>
            </a>
          </div>

          <div className="contact-extras">
            <button
              className="btn-outline contact-btn"
              onClick={() => setShowBrochureModal(true)}
              id="download-brochure-btn"
            >
              <Download size={18} />
              Download Brochure (PDF)
            </button>
          </div>
        </motion.div>

        {/* Right Column — Form */}
        <motion.div
          className="contact-form-wrapper glass-panel"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {submitted ? (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h3>Opening WhatsApp...</h3>
              <p>Your enquiry is being sent. We'll respond shortly!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h3 className="form-heading">Send an Enquiry</h3>
              <p className="form-subtext">Fill in your details — submitting opens WhatsApp directly.</p>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Full Name"
                    className="form-input"
                    id="contact-name"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone Number"
                    className="form-input"
                    id="contact-phone"
                  />
                </div>
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email (optional)"
                  className="form-input"
                  id="contact-email"
                />
              </div>

              <div className="form-group">
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="form-input"
                  id="contact-interest"
                >
                  <option value="Not sure yet">Not sure yet</option>
                  <option value="Textile Setup">Textile Setup</option>
                  <option value="Warehouse">Warehouse</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Automobile">Automobile</option>
                  <option value="Laboratory">Laboratory</option>
                  <option value="Electronics">Electronics</option>
                </select>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message or requirements"
                  rows={4}
                  className="form-input"
                  id="contact-message"
                />
              </div>

              <button type="submit" className="btn-primary submit-btn">
                <MessageCircle size={18} />
                Submit via WhatsApp
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* ── Brochure Download Gate Modal ── */}
      <AnimatePresence>
        {showBrochureModal && (
          <motion.div
            className="brochure-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowBrochureModal(false)}
          >
            <motion.div
              className="brochure-modal glass-panel"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="brochure-close"
                onClick={() => setShowBrochureModal(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {brochureDone ? (
                <div className="brochure-success">
                  <div className="success-icon">✓</div>
                  <h3>Download Starting...</h3>
                  <p>Thank you! Your brochure is downloading.</p>
                </div>
              ) : (
                <>
                  <div className="brochure-modal-header">
                    <div className="brochure-icon-wrap">
                      <FileDown size={28} />
                    </div>
                    <h3>Get the Brochure</h3>
                    <p>Enter your details to download the Vardham Industrial Park brochure.</p>
                  </div>

                  <form onSubmit={handleBrochureSubmit} className="brochure-form">
                    <input
                      type="text"
                      name="name"
                      value={brochureForm.name}
                      onChange={handleBrochureChange}
                      required
                      placeholder="Full Name *"
                      className="form-input"
                      id="brochure-name"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={brochureForm.phone}
                      onChange={handleBrochureChange}
                      required
                      placeholder="Phone Number *"
                      className="form-input"
                      id="brochure-phone"
                    />
                    <button
                      type="submit"
                      className="btn-primary submit-btn"
                      disabled={brochureSubmitting}
                    >
                      <Download size={18} />
                      {brochureSubmitting ? 'Preparing...' : 'Download Now'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;

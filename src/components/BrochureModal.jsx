import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, FileDown } from 'lucide-react';
import './BrochureModal.css';

const BrochureModal = () => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const handleOpen = () => setShowModal(true);
    window.addEventListener('openBrochureModal', handleOpen);
    return () => window.removeEventListener('openBrochureModal', handleOpen);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let recaptchaToken = '';
      if (window.grecaptcha) {
        try { recaptchaToken = await window.grecaptcha.execute('YOUR_SITE_KEY', { action: 'brochure_download' }); } catch (e) {}
      }
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          source: 'brochure_download',
          interest: 'Brochure Download',
          recaptchaToken,
        }),
      });
    } catch (err) {
      console.warn('Could not save to server:', err);
    }
    setDone(true);
    // Trigger actual download
    const link = document.createElement('a');
    link.href = '/brochure.pdf';
    link.download = 'Vardham-Industrial-Park-Brochure.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitting(false);
    setTimeout(() => {
      setShowModal(false);
      setDone(false);
      setForm({ name: '', phone: '' });
    }, 2000);
  };

  return (
    <AnimatePresence>
      {showModal && (
        <motion.div
          className="brochure-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowModal(false)}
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
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {done ? (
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

                <form onSubmit={handleSubmit} className="brochure-form">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Full Name *"
                    className="form-input"
                    id="brochure-global-name"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone Number *"
                    className="form-input"
                    id="brochure-global-phone"
                  />
                  <button
                    type="submit"
                    className="btn-primary submit-btn"
                    disabled={submitting}
                  >
                    <Download size={18} />
                    {submitting ? 'Preparing...' : 'Download Now'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BrochureModal;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle } from 'lucide-react';
import './InquiryModal.css';

const InquiryModal = ({ plot, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    message: ''
  });
  const [sending, setSending] = useState(false);

  if (!plot) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    // Save inquiry to server
    try {
      let recaptchaToken = '';
      if (window.grecaptcha) {
        try { recaptchaToken = await window.grecaptcha.execute('YOUR_SITE_KEY', { action: 'plot_inquiry' }); } catch (e) {}
      }
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          company: formData.company,
          message: formData.message,
          plot_id: plot.id,
          plot_area: plot.area,
          plot_sector: plot.sector || '',
          source: 'plot_inquiry',
          recaptchaToken,
        }),
      });
    } catch (err) {
      console.warn('Could not save inquiry to server:', err);
    }

    const waNumber = '919316572602';
    const text = `Hello, I'm interested in *Plot ${plot.id}* at Vardham Industrial Park.\n\nPlot Details:\n• Plot: ${plot.id}\n• Area: ${plot.area}\n• Sector: ${plot.sector || 'N/A'}\n\nMy Details:\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Company: ${formData.company}${formData.message ? `\n• Requirements: ${formData.message}` : ''}`;

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      setSending(false);
      onClose();
    }, 500);
  };

  const statusColor = plot.status === 'Available' ? 'var(--green)' : plot.status === 'Reserved' ? 'var(--amber)' : 'var(--red)';

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content glass-panel"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>

          {/* Plot Info Header */}
          <div className="modal-header">
            <div className="modal-plot-badge">
              <span className="modal-plot-id">{plot.id}</span>
              <span className="modal-plot-status" style={{ color: statusColor }}>
                {plot.status === 'Reserved' ? 'On Hold' : plot.status}
              </span>
            </div>
            <div className="modal-plot-details">
              <span className="modal-detail-item">Area: {plot.area}</span>
              {plot.sector && <span className="modal-detail-item">Sector: {plot.sector}</span>}
            </div>
          </div>

          <div className="modal-divider" />

          {/* Inquiry Form */}
          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Full Name"
                className="form-input"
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
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name (optional)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message / Requirements (optional)"
                rows={3}
                className="form-input"
              />
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={sending}>
              <MessageCircle size={18} />
              {sending ? 'Opening WhatsApp...' : 'Enquire via WhatsApp'}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default InquiryModal;

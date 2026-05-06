import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';

const PrivacyPolicy = ({ onBack }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-dark)',
      color: 'var(--text-primary)',
      padding: '2rem',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <button
          onClick={onBack}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'none', border: '1px solid var(--steel-700)', borderRadius: '8px',
            color: 'var(--text-primary)', padding: '0.75rem 1.5rem', cursor: 'pointer',
            marginBottom: '2rem', fontSize: '0.9rem',
          }}
        >
          <ArrowLeft size={18} /> Back to Home
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: 'var(--accent-subtle)', border: '1px solid rgba(255,107,43,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)',
          }}>
            <Shield size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>Privacy Policy</h1>
            <p style={{ color: 'var(--steel-400)', fontSize: '0.85rem' }}>Last updated: May 2026</p>
          </div>
        </div>

        <div style={{ lineHeight: 1.8, color: 'var(--steel-300)', fontSize: '0.95rem' }}>
          <Section title="1. Introduction">
            Vardham Industrial Logistic Park ("we", "us", "our"), operated by MJ Group, is committed to protecting
            your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when
            you visit our website.
          </Section>

          <Section title="2. Information We Collect">
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Personal Information:</strong> Name, phone number, and email address when you submit an inquiry form or download our brochure.</li>
              <li><strong>Usage Data:</strong> IP address, device type, screen resolution, browser type, and referrer URL — collected automatically when you visit.</li>
              <li><strong>Form Data:</strong> Plot interest, company name, and messages you submit through our inquiry forms.</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>To respond to your inquiries and provide plot availability information</li>
              <li>To send your inquiry details to our sales team via WhatsApp for faster response</li>
              <li>To analyze website traffic and improve user experience</li>
              <li>To prevent spam and abuse using Google reCAPTCHA</li>
            </ul>
          </Section>

          <Section title="4. Data Storage & Security">
            Your data is stored securely on our servers. We implement appropriate technical and organizational
            measures to protect your personal information against unauthorized access, alteration, disclosure,
            or destruction. We do not sell, trade, or rent your personal information to third parties.
          </Section>

          <Section title="5. Third-Party Services">
            We use the following third-party services:
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Google Analytics:</strong> For website traffic analysis</li>
              <li><strong>Google reCAPTCHA:</strong> For spam protection</li>
              <li><strong>WhatsApp (Meta):</strong> For receiving and responding to inquiries</li>
              <li><strong>Google Maps:</strong> For displaying our location</li>
            </ul>
          </Section>

          <Section title="6. Cookies">
            We use essential cookies for website functionality and analytics cookies (via Google Analytics)
            to understand how visitors interact with our website. You can disable cookies through your
            browser settings.
          </Section>

          <Section title="7. Your Rights">
            You have the right to:
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Request access to your personal data</li>
              <li>Request correction or deletion of your data</li>
              <li>Object to the processing of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </Section>

          <Section title="8. Contact Us">
            If you have questions about this Privacy Policy or wish to exercise your rights, contact us at:
            <div style={{ marginTop: '0.75rem', padding: '1rem', background: 'var(--steel-950)', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
              <p><strong>MJ Group — Vardham Industrial Logistic Park</strong></p>
              <p>📞 +91 93165 72602 / +91 99099 19900</p>
              <p>📧 mjgroup83000@gmail.com</p>
              <p>📍 TP-59, Sachin, Surat, Gujarat 394210</p>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '2rem' }}>
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600,
      color: 'var(--text-primary)', marginBottom: '0.75rem',
      paddingBottom: '0.5rem', borderBottom: '1px solid var(--glass-border)',
    }}>
      {title}
    </h2>
    <div>{children}</div>
  </div>
);

export default PrivacyPolicy;

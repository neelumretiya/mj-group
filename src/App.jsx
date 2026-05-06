import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Industries from './components/Industries';
import About from './components/About';
import Services from './components/Services';
import ProcessFlow from './components/ProcessFlow';
import Masterplan from './components/Masterplan';
import Amenities from './components/Amenities';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import WhatsAppFab from './components/WhatsAppFab';
import CustomCursor from './components/CustomCursor';
import BrochureModal from './components/BrochureModal';
import PrivacyPolicy from './components/PrivacyPolicy';
import './App.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [showPrivacy, setShowPrivacy] = useState(window.location.hash === '#privacy');

  // Listen for hash changes
  useEffect(() => {
    const onHash = () => setShowPrivacy(window.location.hash === '#privacy');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handlePlotClick = (plot) => {
    setSelectedPlot(plot);
  };

  const closeModal = () => {
    setSelectedPlot(null);
  };

  // GSAP Parallax effects
  useEffect(() => {
    // Parallax on hero image
    gsap.to('.hero-img', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Parallax on about image
    gsap.to('.about-img', {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Visitor tracking — fire once on mount
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const isMobile = /Mobi|Android/i.test(navigator.userAgent);
        const isTablet = /Tablet|iPad/i.test(navigator.userAgent);
        await fetch('/api/track-visitor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            page_visited: window.location.pathname,
            device_type: isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop',
            screen_width: window.innerWidth,
            referrer: document.referrer || '',
          }),
        });
      } catch (err) {
        // Silent fail — don't impact user experience
      }
    };
    trackVisitor();
  }, []);

  // If privacy page, show it instead
  if (showPrivacy) {
    return <PrivacyPolicy onBack={() => { window.location.hash = ''; setShowPrivacy(false); }} />;
  }

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />
      <Hero />
      <StatsBar />
      <Industries />
      <About />
      <Services />
      <ProcessFlow />
      <Masterplan onPlotClick={handlePlotClick} />
      <Amenities />
      <Location />
      <Contact />
      <Footer />
      <WhatsAppFab />

      {selectedPlot && (
        <InquiryModal plot={selectedPlot} onClose={closeModal} />
      )}
      <BrochureModal />
    </div>
  );
}

export default App;

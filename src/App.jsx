import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesAndPortfolio from './components/ServicesAndPortfolio';
import ProcurementSections from './components/ProcurementSections';
import ComplianceAndQuality from './components/ComplianceAndQuality';
import OperationsAndWarehousing from './components/OperationsAndWarehousing';
import NetworkAndTrust from './components/NetworkAndTrust';
import EnquiryAndFooter from './components/EnquiryAndFooter';
import { NAV_LINKS } from './data/tradeData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [enquiryPrefill, setEnquiryPrefill] = useState(null);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleRequestQuote = (data) => {
    setEnquiryPrefill({ ...data, _ts: Date.now() });
    scrollToSection('contact');
  };

  const handleSelectProductCategory = (categoryName) => {
    setEnquiryPrefill({ productCategory: categoryName, _ts: Date.now() });
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#172B3A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#073D2E] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Section 1: Corporate Header & Navigation */}
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main id="main-content" className="flex-1">
          {/* Section 2: Global Trade Hero Section */}
          <HeroSection
            onExploreServices={() => scrollToSection('services')}
            onRequestQuote={handleRequestQuote}
          />

          {/* Sections 3 & 4: Comprehensive Services + Global Product Portfolio */}
          <ServicesAndPortfolio
            onSelectProductCategory={handleSelectProductCategory}
            onNavigate={scrollToSection}
          />

          {/* Sections 5 & 6: Procurement Solutions + Why Choose Our Procurement Network? */}
          <ProcurementSections />

          {/* Sections 7, 8 & 9: Documentation, Customs Compliance & Quality Assurance */}
          <ComplianceAndQuality />

          {/* Sections 10, 11 & 12: Supply Chain Operations, How NEON Works & Warehousing */}
          <OperationsAndWarehousing />

          {/* Sections 13, 14 & 15: Global Buyers & Suppliers, Why Businesses Choose NEON & Trusted Sectors */}
          <NetworkAndTrust />

          {/* Section 16 & 17: Global Business Enquiry & Corporate Footer */}
          <EnquiryAndFooter
            prefillData={enquiryPrefill}
            onNavigate={scrollToSection}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

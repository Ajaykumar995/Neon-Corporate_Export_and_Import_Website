import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { NAV_LINKS } from '../data/tradeData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_6px_28px_rgba(7,61,46,0.08)] py-3'
          : 'bg-white/90 backdrop-blur-md border-b border-[#F28C28]/20 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Corporate Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="NEON Global Trade Home"
        >
          <div className="w-9 h-9 rounded-md bg-[#073D2E] border border-[#073D2E] text-[#F28C28] flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
            <Globe className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-xl tracking-[0.14em] leading-none text-[#073D2E]">
              NEON
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5 text-[#4B5B53]">
              Global Trade &amp; Logistics
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors relative ${
                  isActive
                    ? 'text-[#073D2E] font-semibold bg-[#FFF7ED]'
                    : 'text-[#4B5B53] hover:text-[#073D2E] hover:bg-slate-50'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-[#D96B16]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#073D2E] text-white text-sm font-semibold hover:bg-[#0B523E] transition-colors shadow-xs cursor-pointer"
          >
            Get a Quote
            <ArrowUpRight className="w-4 h-4 text-[#F28C28]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md border border-slate-200 text-[#073D2E] hover:bg-[#FFF7ED] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#073D2E] via-[#D96B16] to-[#F28C28] origin-left pointer-events-none"
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFF7ED] text-[#073D2E] font-semibold border-l-2 border-[#D96B16]'
                      : 'text-[#4B5B53] hover:bg-slate-50 hover:text-[#073D2E]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#073D2E] text-white text-sm font-semibold hover:bg-[#0B523E] transition-colors"
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4 text-[#F28C28]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { NAV_LINKS } from '../data/tradeData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const isHomeTop = !scrolled && activeSection === 'home';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_4px_24px_rgba(10,54,40,0.06)] py-3'
          : isHomeTop
          ? 'bg-white/90 backdrop-blur-md border-b border-[#DCE9E2] py-3.5'
          : 'bg-[#10243A]/85 backdrop-blur-md border-b border-white/10 py-3.5'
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
          <div
            className={`w-9 h-9 rounded flex items-center justify-center border transition-colors ${
              isHomeTop
                ? 'bg-[#0A3628] border-[#0A3628] text-[#34D399]'
                : scrolled
                ? 'bg-[#10243A] border-[#10243A] text-[#25B9D1]'
                : 'bg-[#25B9D1]/15 border-[#25B9D1]/50 text-[#25B9D1]'
            }`}
          >
            <Globe className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-display font-extrabold text-xl tracking-[0.14em] leading-none transition-colors ${
                isHomeTop
                  ? 'text-[#0A3628]'
                  : scrolled
                  ? 'text-[#10243A]'
                  : 'text-white'
              }`}
            >
              NEON
            </span>
            <span
              className={`text-[10px] font-medium uppercase tracking-[0.18em] mt-0.5 transition-colors ${
                isHomeTop
                  ? 'text-[#3D6355]'
                  : scrolled
                  ? 'text-[#526577]'
                  : 'text-slate-300'
              }`}
            >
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
                  isHomeTop
                    ? isActive
                      ? 'text-[#0A3628] font-semibold bg-[#ECF5F0]'
                      : 'text-[#3D5A4F] hover:text-[#0A3628] hover:bg-[#F3F8F5]'
                    : scrolled
                    ? isActive
                      ? 'text-[#10243A] font-semibold bg-[#F4F7FA]'
                      : 'text-[#526577] hover:text-[#10243A] hover:bg-slate-50'
                    : isActive
                    ? 'text-white font-semibold bg-white/10'
                    : 'text-slate-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className={`absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full ${
                      isHomeTop ? 'bg-[#0F8A62]' : 'bg-[#25B9D1]'
                    }`}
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
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded text-sm font-semibold transition-all cursor-pointer ${
              isHomeTop
                ? 'bg-[#0A3628] text-white hover:bg-[#0F4D3A]'
                : scrolled
                ? 'bg-[#10243A] text-white hover:bg-[#174A70]'
                : 'bg-[#25B9D1] text-[#10243A] hover:bg-[#34c7df]'
            }`}
          >
            Get a Quote
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-md border transition-colors ${
              isHomeTop || scrolled
                ? 'border-slate-200 text-[#0A3628] hover:bg-slate-100'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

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
                  className={`px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#ECF5F0] text-[#0A3628] font-semibold border-l-2 border-[#0F8A62]'
                      : 'text-[#526577] hover:bg-slate-50 hover:text-[#10243A]'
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
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-[#0A3628] text-white text-sm font-semibold hover:bg-[#0F4D3A] transition-colors"
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

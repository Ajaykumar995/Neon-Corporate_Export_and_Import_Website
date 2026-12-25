import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Ship,
  Plane,
  Truck,
  ArrowRight,
  ShieldCheck,
  Globe2,
  PackageCheck,
  CheckCircle2,
  AlertCircle,
  Compass,
  Anchor,
} from 'lucide-react';
import { TRANSPORT_MODES } from '../data/tradeData';

const MODE_ICONS = {
  sea: Ship,
  air: Plane,
  land: Truck,
};

export default function HeroSection({ onExploreServices, onRequestQuote }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const [selectedMode, setSelectedMode] = useState('sea');
  const [tradeType, setTradeType] = useState('Export');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeMode = TRANSPORT_MODES.find((m) => m.id === selectedMode) || TRANSPORT_MODES[0];

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!origin.trim() || !destination.trim()) {
      setError('Please specify both origin and destination.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid corporate email address.');
      return;
    }
    setSubmitted(true);
    onRequestQuote({
      transportMode: selectedMode,
      tradeDirection: tradeType,
      route: `${origin.trim()} → ${destination.trim()}`,
      email: email.trim(),
    });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative scroll-mt-20 bg-gradient-to-br from-[#FFF7ED] via-[#FDE8CE] to-[#F7CFA2] text-[#073D2E] pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden border-b border-[#F28C28]/25"
    >
      {/* Subtle Architectural Grid & Soft Warm Orange Atmospheric Lighting */}
      <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />
      <div
        className="absolute -top-32 -left-24 w-[540px] h-[540px] rounded-full pointer-events-none opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(242,140,40,0.32) 0%, rgba(255,247,237,0) 70%)' }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-[480px] h-[360px] rounded-full pointer-events-none opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(217,107,22,0.22) 0%, rgba(255,247,237,0) 70%)' }}
      />

      {/* Right-Side Warm Burnt Orange Architectural Panel with Subtle Parallax */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[35%] bg-gradient-to-b from-[#F28C28] via-[#D96B16] to-[#B8540D] pointer-events-none overflow-hidden">
        <motion.img
          style={{ y: bgParallaxY }}
          src="/images/hero-cargo.jpg"
          alt="International container vessel docked at deepwater maritime terminal"
          className="w-full h-[115%] object-cover object-center opacity-20 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#F28C28]/60 via-[#D96B16]/75 to-[#073D2E]/35" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F28C28]/40 bg-white/90 shadow-2xs text-[#073D2E] text-xs font-bold uppercase tracking-[0.16em]">
              <Globe2 className="w-3.5 h-3.5 text-[#D96B16]" />
              International Trade &amp; Supply Chain Partner
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-[#073D2E]">
              Connecting Global Markets with{' '}
              <span className="text-[#D96B16] underline decoration-[#F28C28]/50 decoration-4 underline-offset-8">
                Precision Trade
              </span>{' '}
              &amp; Logistics.
            </h1>

            <p className="text-base sm:text-lg text-[#2C3E35] max-w-xl leading-relaxed">
              NEON is an international export, import, procurement, and multimodal logistics enterprise.
              We structure compliant cross-border supply chains—from vetted factory sourcing and quality
              assurance to customs clearance and final-mile delivery.
            </p>

            {/* Three Service Highlights: Refined Light Cards */}
            <div className="grid sm:grid-cols-3 gap-3.5 pt-1">
              <div className="bg-white/95 border border-[#F28C28]/25 rounded-lg p-4 shadow-[0_4px_16px_rgba(217,107,22,0.06)]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#073D2E]">
                  <PackageCheck className="w-4 h-4 text-[#D96B16] shrink-0" />
                  Export Execution
                </div>
                <p className="text-xs text-[#4B5B53] mt-1.5 leading-relaxed">
                  Factory-to-port consolidation, LC documentation &amp; carrier booking.
                </p>
              </div>

              <div className="bg-white/95 border border-[#F28C28]/25 rounded-lg p-4 shadow-[0_4px_16px_rgba(217,107,22,0.06)]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#073D2E]">
                  <ShieldCheck className="w-4 h-4 text-[#D96B16] shrink-0" />
                  Import &amp; Customs
                </div>
                <p className="text-xs text-[#4B5B53] mt-1.5 leading-relaxed">
                  HS tariff governance, pre-arrival clearance &amp; bonded transit.
                </p>
              </div>

              <div className="bg-white/95 border border-[#F28C28]/25 rounded-lg p-4 shadow-[0_4px_16px_rgba(217,107,22,0.06)]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#073D2E]">
                  <Ship className="w-4 h-4 text-[#D96B16] shrink-0" />
                  Multimodal Freight
                </div>
                <p className="text-xs text-[#4B5B53] mt-1.5 leading-relaxed">
                  Integrated Sea, Air, and Land corridors under unified control.
                </p>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#073D2E] text-white font-semibold text-sm hover:bg-[#0B523E] shadow-sm transition-colors cursor-pointer"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4 text-[#F28C28]" />
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote({ transportMode: selectedMode, tradeDirection: tradeType })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#D96B16]/40 bg-white/95 text-[#073D2E] font-semibold text-sm hover:bg-[#FFF7ED] hover:border-[#D96B16] transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
            </div>

            {/* Trade Governance Bar */}
            <div className="pt-2">
              <div className="bg-white/90 border border-[#F28C28]/25 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2C3E35]">
                <div className="flex items-center gap-2 font-semibold text-[#073D2E]">
                  <Anchor className="w-4 h-4 text-[#D96B16]" />
                  <span>Global Trade Governance</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28]" />
                    Incoterms® 2020
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28]" />
                    Sea • Air • Land
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28]" />
                    Asia • Europe • Americas • MEA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Redesigned Quick Trade Desk Enquiry Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-white text-[#172B3A] rounded-xl border border-[#F28C28]/30 shadow-[0_24px_48px_rgba(7,61,46,0.18)] overflow-hidden">
              {/* Deep Forest Green Header with Logistics Background & Dark Overlay */}
              <div className="relative h-32 bg-[#073D2E] overflow-hidden flex items-end">
                <img
                  src="/images/hero-cargo.jpg"
                  alt="Container ship maritime logistics"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073D2E] via-[#073D2E]/75 to-[#073D2E]/40" />
                <div className="relative z-10 w-full px-6 py-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28] block mb-1">
                      QUICK TRADE DESK
                    </span>
                    <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-white">
                      Route &amp; Freight Enquiry
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-md bg-white/10 backdrop-blur-xs border border-white/20 text-white shrink-0">
                    <Compass className="w-3.5 h-3.5 text-[#F28C28]" />
                    B2B Desk
                  </span>
                </div>
              </div>

              {/* Form Body */}
              <div className="p-6 sm:p-7 bg-gradient-to-b from-white to-[#FFF7ED]/45">
                {/* Sea, Air, Land Transportation Selector */}
                <div className="mb-4">
                  <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5B53] mb-2">
                    Select Transportation Mode
                  </label>
                  <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Transportation Mode">
                    {TRANSPORT_MODES.map((mode) => {
                      const Icon = MODE_ICONS[mode.id];
                      const isSelected = selectedMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => {
                            setSelectedMode(mode.id);
                            setSubmitted(false);
                          }}
                          role="radio"
                          aria-checked={isSelected}
                          className={`flex flex-col items-center justify-center py-2.5 sm:py-3 px-1.5 sm:px-2 rounded-lg border text-center transition-all cursor-pointer min-w-0 ${
                            isSelected
                              ? 'bg-[#073D2E] border-[#073D2E] text-white shadow-sm'
                              : 'bg-[#FFF7ED] border-[#F28C28]/25 text-[#073D2E] hover:border-[#D96B16]'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 mb-1.5 ${
                              isSelected ? 'text-[#F28C28]' : 'text-[#D96B16]'
                            }`}
                          />
                          <span className="text-[11px] sm:text-xs font-semibold leading-tight">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2.5 p-3 rounded-lg bg-[#FFF7ED] border border-[#F28C28]/25 text-xs text-[#2C3E35] leading-relaxed">
                    <span className="font-semibold text-[#073D2E]">{activeMode.shortDesc}: </span>
                    {activeMode.detail}
                  </div>
                </div>

                {/* Trade Direction Toggle */}
                <div className="mb-4">
                  <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5B53] mb-2">
                    Trade Scope
                  </label>
                  <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-2 sm:gap-2.5">
                    {['Export', 'Import', 'Procurement'].map((scope) => (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setTradeType(scope)}
                        className={`flex-1 min-w-[86px] py-2.5 px-2 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          tradeType === scope
                            ? 'bg-[#D96B16] border-[#D96B16] text-white shadow-2xs'
                            : 'bg-white border-slate-200 text-[#2C3E35] hover:border-[#F28C28]'
                        }`}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Corridor Form */}
                <form onSubmit={handleQuickSubmit} className="space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-origin" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Origin
                      </label>
                      <input
                        id="hero-origin"
                        type="text"
                        value={origin}
                        onChange={(e) => {
                          setOrigin(e.target.value);
                          setSubmitted(false);
                        }}
                        placeholder="e.g., Shanghai Port"
                        className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-[#172B3A] placeholder:text-slate-400 focus:outline-none focus:border-[#073D2E] focus:ring-1 focus:ring-[#073D2E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-destination" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Destination
                      </label>
                      <input
                        id="hero-destination"
                        type="text"
                        value={destination}
                        onChange={(e) => {
                          setDestination(e.target.value);
                          setSubmitted(false);
                        }}
                        placeholder="e.g., Rotterdam"
                        className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-[#172B3A] placeholder:text-slate-400 focus:outline-none focus:border-[#073D2E] focus:ring-1 focus:ring-[#073D2E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hero-email" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                      Corporate Email
                    </label>
                    <input
                      id="hero-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="procurement@company.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-slate-300 text-sm text-[#172B3A] placeholder:text-slate-400 focus:outline-none focus:border-[#073D2E] focus:ring-1 focus:ring-[#073D2E]"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {submitted && (
                    <div className="flex items-start gap-2 text-xs text-[#073D2E] bg-[#FFF7ED] border border-[#F28C28]/40 rounded-lg px-3 py-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D96B16] shrink-0 mt-0.5" />
                      <span>
                        Details pre-filled in our full enquiry form below. Complete your cargo specs to finalize.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full h-11 px-4 rounded-lg bg-[#073D2E] text-white text-sm font-semibold hover:bg-[#0B523E] transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    Continue to Full Enquiry
                    <ArrowRight className="w-4 h-4 text-[#F28C28]" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import {
  Ship,
  Plane,
  Truck,
  Send,
  CheckCircle2,
  AlertCircle,
  Globe,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  Info,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { NAV_LINKS, TRANSPORT_MODES } from '../data/tradeData';

const MODE_ICONS = {
  sea: Ship,
  air: Plane,
  land: Truck,
};

export default function EnquiryAndFooter({ prefillData, onNavigate }) {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    tradeDirection: 'Export',
    transportMode: 'sea',
    incoterms: 'FOB',
    route: '',
    cargoDetails: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (prefillData) {
      setFormData((prev) => {
        const cleanedDetails = prev.cargoDetails.replace(/^Product Category: .*\n?/, '');
        return {
          ...prev,
          transportMode: prefillData.transportMode || prev.transportMode,
          tradeDirection: prefillData.tradeDirection || prev.tradeDirection,
          route: prefillData.route || prev.route,
          email: prefillData.email || prev.email,
          cargoDetails: prefillData.productCategory
            ? `Product Category: ${prefillData.productCategory}\n${cleanedDetails}`
            : prev.cargoDetails,
        };
      });
      setSubmittedSummary(null);
    }
  }, [prefillData]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!formData.companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!formData.contactName.trim()) nextErrors.contactName = 'Contact person name is required.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a valid corporate email address.';
    }
    if (!formData.route.trim()) nextErrors.route = 'Please specify origin and destination.';
    if (!formData.cargoDetails.trim() || formData.cargoDetails.trim().length < 10) {
      nextErrors.cargoDetails = 'Please describe your cargo, commodity, or procurement scope.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedSummary(null);
      return;
    }
    setErrors({});
    setSubmittedSummary({ ...formData, referenceId: `NEON-${Date.now().toString().slice(-6)}` });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {/* SECTION 16: Global Business Enquiry & Call to Action */}
      <section id="contact" className="scroll-mt-20 py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Corporate Trade Desk Info */}
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                eyebrow="Commercial Trade Desk"
                title="Global Business Enquiry & Call to Action"
                subtitle="Partner with NEON for structured export-import execution, international procurement, and multimodal freight coordination."
              />

              <div className="bg-[#FAF9F6] border border-slate-200 rounded-lg p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#D96B16] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4B5B53]">
                      Trade &amp; Procurement Desk
                    </div>
                    <div className="text-sm font-semibold text-[#073D2E] mt-0.5">
                      trade@neon-global.com
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D96B16] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4B5B53]">
                      Global Operations Coordination
                    </div>
                    <div className="text-sm font-semibold text-[#073D2E] mt-0.5">
                      Asia-Pacific • Europe • Middle East • Americas
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D96B16] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4B5B53]">
                      Commercial Response Standard
                    </div>
                    <div className="text-sm text-[#4B5B53] mt-0.5 leading-relaxed">
                      Structured routing and sourcing proposals prepared upon receipt of complete cargo specifications.
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FFF7ED] border border-[#F28C28]/35 flex items-start gap-3 text-xs text-[#2C3E35] leading-relaxed">
                <Info className="w-4 h-4 text-[#D96B16] shrink-0 mt-0.5" />
                <span>
                  <strong>Frontend Demonstration Notice:</strong> This corporate website operates as a
                  frontend-only interface without a live backend server. Submitting the enquiry form
                  validates your trade brief locally and generates a structured confirmation summary.
                </span>
              </div>
            </div>

            {/* Right: Full Validated Enquiry Form */}
            <div className="lg:col-span-7 bg-[#FAF9F6] border border-slate-200 rounded-lg p-6 sm:p-8">
              {submittedSummary ? (
                <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#FFF7ED] text-[#D96B16] border border-[#F28C28]/30 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-[#D96B16]">
                        REF: {submittedSummary.referenceId}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#073D2E]">
                        Trade Enquiry Validated (Frontend Preview)
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#4B5B53] leading-relaxed">
                    Your enquiry has been validated in the browser. Because this site is a frontend-only
                    deployment, no data was transmitted to an external server.
                  </p>

                  <div className="bg-[#FAF9F6] border border-slate-200 rounded-md p-4 grid sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#4B5B53] block">Company</span>
                      <span className="font-semibold text-[#073D2E]">{submittedSummary.companyName}</span>
                    </div>
                    <div>
                      <span className="text-[#4B5B53] block">Contact</span>
                      <span className="font-semibold text-[#073D2E]">
                        {submittedSummary.contactName} ({submittedSummary.email})
                      </span>
                    </div>
                    <div>
                      <span className="text-[#4B5B53] block">Scope &amp; Mode</span>
                      <span className="font-semibold text-[#073D2E]">
                        {submittedSummary.tradeDirection} • {submittedSummary.transportMode.toUpperCase()} ({submittedSummary.incoterms})
                      </span>
                    </div>
                    <div>
                      <span className="text-[#4B5B53] block">Corridor</span>
                      <span className="font-semibold text-[#073D2E]">{submittedSummary.route}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="px-5 py-2.5 rounded-md bg-[#073D2E] text-white text-sm font-semibold hover:bg-[#0B523E] transition-colors cursor-pointer"
                  >
                    Edit or Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder="Acme Industrial Corp."
                        className="w-full h-11 px-3.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      />
                      {errors.companyName && (
                        <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactName" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Contact Person *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={formData.contactName}
                        onChange={(e) => handleChange('contactName', e.target.value)}
                        placeholder="Full Name &amp; Title"
                        className="w-full h-11 px-3.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      />
                      {errors.contactName && (
                        <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.contactName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="workEmail" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Corporate Email *
                      </label>
                      <input
                        id="workEmail"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="supplychain@company.com"
                        className="w-full h-11 px-3.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Phone / Direct Line (Optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+1 (555) 010-2000"
                        className="w-full h-11 px-3.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      />
                    </div>
                  </div>

                  {/* Transport Mode Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                      Transport Mode
                    </label>
                    <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Full Enquiry Transport Mode">
                      {TRANSPORT_MODES.map((mode) => {
                        const Icon = MODE_ICONS[mode.id];
                        const active = formData.transportMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => handleChange('transportMode', mode.id)}
                            className={`py-2.5 px-2 sm:px-3 rounded-md border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 sm:gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#073D2E] border-[#073D2E] text-white'
                                : 'bg-white border-slate-300 text-[#073D2E] hover:border-[#D96B16]'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#F28C28]' : 'text-[#D96B16]'}`} />
                            <span className="truncate">{mode.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-3">
                      <label htmlFor="tradeDirection" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Trade Scope
                      </label>
                      <select
                        id="tradeDirection"
                        value={formData.tradeDirection}
                        onChange={(e) => handleChange('tradeDirection', e.target.value)}
                        className="w-full h-11 px-3 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      >
                        <option value="Export">Export</option>
                        <option value="Import">Import</option>
                        <option value="Procurement">Procurement</option>
                        <option value="Warehousing">Warehousing</option>
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label htmlFor="incoterms" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Preferred Incoterms
                      </label>
                      <select
                        id="incoterms"
                        value={formData.incoterms}
                        onChange={(e) => handleChange('incoterms', e.target.value)}
                        className="w-full h-11 px-3 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      >
                        <option value="EXW">EXW (Ex Works)</option>
                        <option value="FOB">FOB (Free On Board)</option>
                        <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                        <option value="DAP">DAP (Delivered at Place)</option>
                        <option value="DDP">DDP (Delivered Duty Paid)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-5">
                      <label htmlFor="route" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                        Origin → Destination *
                      </label>
                      <input
                        id="route"
                        type="text"
                        value={formData.route}
                        onChange={(e) => handleChange('route', e.target.value)}
                        placeholder="e.g., Mumbai → Hamburg"
                        className="w-full h-11 px-3.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                      />
                    </div>
                  </div>
                  {errors.route && (
                    <p className="text-xs text-red-700 -mt-3 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.route}
                    </p>
                  )}

                  <div>
                    <label htmlFor="cargoDetails" className="block text-xs font-semibold text-[#073D2E] mb-1.5">
                      Cargo Specifications, HS Code, or Sourcing Brief *
                    </label>
                    <textarea
                      id="cargoDetails"
                      rows={4}
                      value={formData.cargoDetails}
                      onChange={(e) => handleChange('cargoDetails', e.target.value)}
                      placeholder="Specify commodity, estimated volume/weight (FCL/LCL/kg), packaging, and target timeline..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-white border border-slate-300 text-sm text-[#172B3A] focus:outline-none focus:border-[#073D2E]"
                    />
                    {errors.cargoDetails && (
                      <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.cargoDetails}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 px-6 rounded-md bg-[#073D2E] text-white font-semibold text-sm hover:bg-[#0B523E] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4 text-[#F28C28]" />
                    Submit Commercial Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 17: Corporate Footer */}
      <footer className="bg-[#052B20] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-md bg-[#F28C28]/15 border border-[#F28C28]/40 flex items-center justify-center text-[#F28C28]">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-xl tracking-[0.14em] text-white block leading-none">
                    NEON
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Global Trade &amp; Logistics
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                International export, import, strategic procurement, and multimodal logistics
                engineered for compliant B2B global commerce.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-slate-400 hover:text-[#F28C28] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Summary */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Trade &amp; Logistics
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>International Export Operations</li>
                <li>Structured Import &amp; Clearance</li>
                <li>Global Procurement &amp; QA</li>
                <li>Sea, Air &amp; Land Freight</li>
                <li>Bonded Warehousing &amp; 3PL</li>
              </ul>
            </div>

            {/* Governance & Contact */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Trade Governance
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>Incoterms® 2020 Aligned</li>
                <li>HS Tariff &amp; Origin Compliance</li>
                <li>Pre-Shipment Inspection Protocols</li>
                <li className="pt-2 text-white font-medium">trade@neon-global.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} NEON Global Trade &amp; Logistics. All rights reserved.</p>
            <p>International Export • Import • Procurement • Supply Chain</p>
          </div>
        </div>
      </footer>

      {/* Accessible Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-md bg-[#073D2E] text-white border border-[#F28C28]/50 shadow-lg hover:bg-[#0B523E] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 text-[#F28C28]" />
        </button>
      )}
    </>
  );
}

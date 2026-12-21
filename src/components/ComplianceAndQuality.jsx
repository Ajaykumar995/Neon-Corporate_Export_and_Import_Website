import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Anchor,
  Globe,
  Landmark,
  Shield,
  ClipboardCheck,
  Scale,
  CheckSquare,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  DOCUMENTATION_ITEMS,
  CUSTOMS_PILLARS,
  INCOTERMS_MATRIX,
  QUALITY_GATES,
} from '../data/tradeData';

const DOC_ICONS = [FileText, Anchor, Globe, Landmark, Shield, ClipboardCheck];

export default function ComplianceAndQuality() {
  const [activeIncoterm, setActiveIncoterm] = useState('FOB');
  const selectedTerm =
    INCOTERMS_MATRIX.find((t) => t.code === activeIncoterm) || INCOTERMS_MATRIX[1];

  return (
    <>
      {/* SECTION 7: Documentation & Compliance (Structured Document Ledger) */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Trade Paperwork Precision"
              title="Documentation & Compliance"
              subtitle="Accurate, bank-ready, and customs-synchronized trade documentation that prevents border delays and documentary credit discrepancies."
            />
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#073D2E] bg-[#FFF7ED] border border-[#F28C28]/35 px-3.5 py-2 rounded-md shrink-0">
              UCP 600 &amp; Customs-Synchronized Format
            </span>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-200 bg-white">
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {DOCUMENTATION_ITEMS.map((doc, idx) => {
                const Icon = DOC_ICONS[idx % DOC_ICONS.length];
                return (
                  <motion.div
                    key={doc.docCode}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`p-6 sm:p-7 flex items-start gap-4 hover:bg-[#FAF9F6] transition-colors ${
                      idx >= 2 ? 'border-t border-slate-200' : ''
                    }`}
                  >
                    <div className="w-11 h-11 rounded-md bg-[#FAF9F6] border border-slate-200 flex items-center justify-center text-[#073D2E] shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <span className="inline-block text-[11px] font-mono font-bold text-[#F28C28] bg-[#073D2E] px-2 py-0.5 rounded">
                          {doc.docCode}
                        </span>
                        <h3 className="font-display text-base font-bold text-[#073D2E]">
                          {doc.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B5B53] leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Customs & Trade Compliance (Deep Forest Emerald + Interactive Incoterms Matrix) */}
      <section className="py-20 lg:py-24 bg-[#073D2E] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-grid opacity-45 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                dark
                eyebrow="Regulatory Governance"
                title="Customs & Trade Compliance"
                subtitle="Cross-border trade demands disciplined adherence to tariff schedules, origin rules, and international sanctions frameworks."
              />

              <div className="p-5 rounded-lg bg-white/[0.06] border border-[#F28C28]/35 flex items-start gap-3.5">
                <Scale className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Every consignment handled by NEON undergoes pre-shipment tariff verification and
                  Incoterms® 2020 responsibility mapping before cargo departs origin.
                </p>
              </div>

              {/* Interactive Incoterms 2020 Responsibility Matrix */}
              <div className="rounded-lg bg-[#052B20] border border-white/15 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F28C28]">
                    Incoterms® 2020 Reference
                  </span>
                  <span className="text-[11px] text-slate-300">Select Term</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 mb-4" role="tablist" aria-label="Incoterms 2020">
                  {INCOTERMS_MATRIX.map((term) => {
                    const isActive = term.code === activeIncoterm;
                    return (
                      <button
                        key={term.code}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIncoterm(term.code)}
                        className={`py-2 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#D96B16] text-white'
                            : 'bg-white/[0.06] text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {term.code}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTerm.code}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    <div className="text-sm font-bold text-white">
                      {selectedTerm.code} — {selectedTerm.name}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {selectedTerm.summary}
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                      <div className="flex justify-between bg-white/[0.04] px-2.5 py-1.5 rounded">
                        <span className="text-slate-400">Export:</span>
                        <span className="font-semibold text-[#F28C28]">{selectedTerm.exportClearance}</span>
                      </div>
                      <div className="flex justify-between bg-white/[0.04] px-2.5 py-1.5 rounded">
                        <span className="text-slate-400">Freight:</span>
                        <span className="font-semibold text-[#F28C28]">{selectedTerm.mainFreight}</span>
                      </div>
                      <div className="flex justify-between bg-white/[0.04] px-2.5 py-1.5 rounded">
                        <span className="text-slate-400">Insurance:</span>
                        <span className="font-semibold text-white">{selectedTerm.insurance}</span>
                      </div>
                      <div className="flex justify-between bg-white/[0.04] px-2.5 py-1.5 rounded">
                        <span className="text-slate-400">Import:</span>
                        <span className="font-semibold text-white">{selectedTerm.importClearance}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {CUSTOMS_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="p-6 rounded-lg bg-white/[0.04] border border-white/15 hover:border-[#F28C28]/60 transition-colors"
                >
                  <span className="text-xs font-mono font-bold text-[#F28C28]">
                    0{idx + 1} / GOVERNANCE
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-2 mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Quality Assurance */}
      <section className="py-20 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm group">
                <div className="overflow-hidden">
                  <img
                    src="/images/quality-inspection.jpg"
                    alt="Quality assurance specialist inspecting export cargo pallets with digital tablet"
                    className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 bg-white border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#D96B16]">
                      Inspection Protocol
                    </div>
                    <div className="text-sm font-semibold text-[#073D2E] mt-0.5">
                      Four-Stage Cargo Verification
                    </div>
                  </div>
                  <CheckSquare className="w-5 h-5 text-[#073D2E]" />
                </div>
              </div>
            </div>

            {/* Right Quality Gates */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <SectionHeader
                eyebrow="Cargo Integrity"
                title="Quality Assurance"
                subtitle="We verify product conformity, packaging durability, and container loading integrity before freight leaves the origin port."
              />

              <div className="mt-8 space-y-4">
                {QUALITY_GATES.map((gate, idx) => (
                  <motion.div
                    key={gate.phase}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="bg-white p-5 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#D96B16]/50 transition-colors"
                  >
                    <div className="sm:w-40 shrink-0">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded bg-[#FFF7ED] text-[#D96B16] border border-[#F28C28]/30">
                        {gate.phase}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#073D2E]">
                        {gate.title}
                      </h3>
                      <p className="text-sm text-[#4B5B53] mt-1 leading-relaxed">
                        {gate.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

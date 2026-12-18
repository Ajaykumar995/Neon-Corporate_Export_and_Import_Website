import React from 'react';
import { motion } from 'framer-motion';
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
import { DOCUMENTATION_ITEMS, CUSTOMS_PILLARS, QUALITY_GATES } from '../data/tradeData';

const DOC_ICONS = [FileText, Anchor, Globe, Landmark, Shield, ClipboardCheck];

export default function ComplianceAndQuality() {
  return (
    <>
      {/* SECTION 7: Documentation & Compliance */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Trade Paperwork Precision"
            title="Documentation & Compliance"
            subtitle="Accurate, bank-ready, and customs-synchronized trade documentation that prevents border delays and documentary credit discrepancies."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOCUMENTATION_ITEMS.map((doc, idx) => {
              const Icon = DOC_ICONS[idx % DOC_ICONS.length];
              return (
                <motion.div
                  key={doc.docCode}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="p-6 rounded-md bg-[#F4F7FA] border border-slate-200 flex items-start gap-4 hover:bg-white hover:border-[#174A70] transition-colors"
                >
                  <div className="w-12 h-12 rounded bg-white border border-slate-200 flex items-center justify-center text-[#174A70] shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-mono font-bold text-[#25B9D1] bg-[#10243A] px-2 py-0.5 rounded mb-2">
                      {doc.docCode}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#10243A] mb-1.5">
                      {doc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526577] leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: Customs & Trade Compliance */}
      <section className="py-20 lg:py-24 bg-[#10243A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-grid opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                dark
                eyebrow="Regulatory Governance"
                title="Customs & Trade Compliance"
                subtitle="Cross-border trade demands disciplined adherence to tariff schedules, origin rules, and international sanctions frameworks."
              />
              <div className="mt-8 p-5 rounded-md bg-[#174A70]/35 border border-[#25B9D1]/30 flex items-start gap-3.5">
                <Scale className="w-5 h-5 text-[#25B9D1] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Every consignment handled by NEON undergoes pre-shipment tariff verification and
                  Incoterms responsibility mapping before cargo departs origin.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {CUSTOMS_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="p-6 rounded-md bg-white/[0.04] border border-white/15 hover:border-[#25B9D1]/60 transition-colors"
                >
                  <span className="text-xs font-mono font-bold text-[#25B9D1]">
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
      <section className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-md overflow-hidden border border-slate-200 bg-white shadow-sm">
                <img
                  src="/images/quality-inspection.jpg"
                  alt="Quality assurance specialist inspecting export cargo pallets with digital tablet"
                  className="w-full h-[420px] object-cover"
                />
                <div className="p-5 bg-white border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#174A70]">
                      Inspection Protocol
                    </div>
                    <div className="text-sm font-semibold text-[#10243A] mt-0.5">
                      Four-Stage Cargo Verification
                    </div>
                  </div>
                  <CheckSquare className="w-5 h-5 text-[#25B9D1]" />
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
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="bg-white p-5 rounded-md border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="sm:w-36 shrink-0">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-[#F4F7FA] text-[#174A70] border border-slate-200">
                        {gate.phase}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#10243A]">
                        {gate.title}
                      </h3>
                      <p className="text-sm text-[#526577] mt-1 leading-relaxed">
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

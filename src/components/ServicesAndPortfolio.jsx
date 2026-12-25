import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ship,
  PackageOpen,
  Briefcase,
  PlaneTakeoff,
  FileCheck2,
  Warehouse,
  ArrowUpRight,
  Check,
  Layers,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SERVICES_DATA, PRODUCT_PORTFOLIO } from '../data/tradeData';

const SERVICE_ICONS = {
  'export-management': Ship,
  'import-sourcing': PackageOpen,
  'global-procurement': Briefcase,
  'multimodal-freight': PlaneTakeoff,
  'customs-brokerage': FileCheck2,
  'warehousing-3pl': Warehouse,
};

export default function ServicesAndPortfolio({ onSelectProductCategory, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState(PRODUCT_PORTFOLIO[0].code);

  const selectedProduct =
    PRODUCT_PORTFOLIO.find((p) => p.code === activeCategory) || PRODUCT_PORTFOLIO[0];

  return (
    <>
      {/* SECTION 3: Our Comprehensive Services */}
      <section id="services" className="scroll-mt-20 py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Our Comprehensive Services"
              subtitle="Integrated international trade, procurement, customs governance, and freight execution engineered for B2B reliability."
            />
            <a
              href="#contact"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#073D2E] hover:text-[#D96B16] transition-colors shrink-0"
            >
              Discuss a Custom Trade Mandate
              <ArrowUpRight className="w-4 h-4 text-[#D96B16]" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] || Ship;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between hover:border-[#073D2E]/40 hover:shadow-[0_12px_32px_rgba(7,61,46,0.06)] transition-all relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100 group-hover:bg-[#D96B16] transition-colors" />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-md bg-[#FAF9F6] border border-slate-200 flex items-center justify-center text-[#073D2E] group-hover:bg-[#073D2E] group-hover:border-[#073D2E] group-hover:text-[#F28C28] transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4B5B53]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#073D2E] mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#4B5B53] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-slate-100">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs font-medium text-[#172B3A]">
                        <Check className="w-3.5 h-3.5 text-[#D96B16] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Explore Our Global Product Portfolio */}
      <section id="products" className="scroll-mt-20 py-20 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Trade Commodities & Goods"
            title="Explore Our Global Product Portfolio"
            subtitle="NEON manages cross-border sourcing, export packaging, and compliant import delivery across six primary industrial and commercial verticals."
          />

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
            {/* Category Selector Grid (Left 7 cols) */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4" role="tablist" aria-label="Product Portfolio Categories">
              {PRODUCT_PORTFOLIO.map((item) => {
                const isSelected = item.code === activeCategory;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(item.code)}
                    className={`text-left p-5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#073D2E] border-[#073D2E] text-white shadow-md'
                        : 'bg-white border-slate-200 text-[#172B3A] hover:border-[#D96B16]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[11px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#F28C28]/20 text-[#F28C28]'
                            : 'bg-[#FFF7ED] text-[#D96B16] border border-[#F28C28]/25'
                        }`}
                      >
                        {item.code}
                      </span>
                      <Layers
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#F28C28]' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <h3
                      className={`font-display text-base font-bold ${
                        isSelected ? 'text-white' : 'text-[#073D2E]'
                      }`}
                    >
                      {item.category}
                    </h3>
                    <p
                      className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-[#4B5B53]'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Category Specification Panel (Right 5 cols) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-7 lg:sticky lg:top-28 shadow-[0_8px_28px_rgba(7,61,46,0.05)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedProduct.code}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#D96B16]">
                        {selectedProduct.code} SPECIFICATION
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#073D2E] mt-1">
                        {selectedProduct.category}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#4B5B53] leading-relaxed mb-6">
                    {selectedProduct.summary}
                  </p>

                  <div className="mb-7">
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#073D2E] mb-3">
                      Representative Product Lines
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProduct.items.map((line) => (
                        <li
                          key={line}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-md bg-[#FAF9F6] border border-slate-200/80 text-sm font-medium text-[#172B3A]"
                        >
                          <span>{line}</span>
                          <span className="text-[11px] font-semibold text-[#073D2E] bg-[#FFF7ED] border border-[#F28C28]/25 px-2 py-0.5 rounded">
                            Export / Import
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProductCategory(selectedProduct.category)}
                    className="w-full py-3 px-4 rounded-md bg-[#073D2E] text-white text-sm font-semibold hover:bg-[#0B523E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Request Sourcing / Freight Quote
                    <ArrowUpRight className="w-4 h-4 text-[#F28C28]" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

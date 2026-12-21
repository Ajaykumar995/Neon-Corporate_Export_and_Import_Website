import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2, MapPin, Building2, Check } from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  NETWORK_REGIONS,
  WHY_NEON_PILLARS,
  ENTERPRISE_SECTORS,
} from '../data/tradeData';

export default function NetworkAndTrust() {
  const [activeRegion, setActiveRegion] = useState(NETWORK_REGIONS[0].region);

  const selectedRegion =
    NETWORK_REGIONS.find((r) => r.region === activeRegion) || NETWORK_REGIONS[0];

  return (
    <>
      {/* SECTION 13: Global Buyers & Suppliers */}
      <section id="network" className="scroll-mt-20 py-20 lg:py-24 bg-[#073D2E] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-grid opacity-45 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            dark
            eyebrow="International Corridors"
            title="Global Buyers & Suppliers"
            subtitle="Connecting verified manufacturing hubs with commercial buyers across primary maritime and air-freight gateways."
          />

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Regional Corridor Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Global Trade Regions">
              {NETWORK_REGIONS.map((item) => {
                const isSelected = item.region === activeRegion;
                return (
                  <button
                    key={item.region}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveRegion(item.region)}
                    className={`text-left p-5 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F5E47] border-[#F28C28] text-white shadow-md'
                        : 'bg-white/[0.04] border-white/15 text-slate-300 hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-white">
                        {item.region}
                      </span>
                      <MapPin
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#F28C28]' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <p className="text-xs text-[#F28C28] font-mono mt-1.5">
                      {item.corridors}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Global Network Schematic Visualization */}
            <div className="lg:col-span-7 bg-[#052B20] border border-white/15 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <Globe2 className="w-5 h-5 text-[#F28C28]" />
                  <span className="font-display font-bold text-lg text-white">
                    {selectedRegion.region} Trade Corridor
                  </span>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#F28C28]/15 text-[#F28C28]">
                  Active Gateway
                </span>
              </div>

              {/* Clean Architectural SVG Route Map */}
              <div className="my-4 bg-[#073D2E] border border-white/10 rounded-md p-4 overflow-hidden">
                <svg
                  viewBox="0 0 640 220"
                  className="w-full h-44 sm:h-52"
                  role="img"
                  aria-label="NEON Global Trade Corridor Network Diagram"
                >
                  <defs>
                    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="220" fill="url(#grid)" />
                  {/* Trade Arcs */}
                  <path
                    d="M 95 110 Q 220 35 330 95"
                    fill="none"
                    stroke="#F28C28"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <path
                    d="M 330 95 Q 440 45 545 115"
                    fill="none"
                    stroke="#F28C28"
                    strokeWidth="2"
                  />
                  <path
                    d="M 330 95 Q 370 165 435 160"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2"
                  />
                  <path
                    d="M 95 110 Q 260 185 435 160"
                    fill="none"
                    stroke="rgba(242,140,40,0.45)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Regional Nodes */}
                  {[
                    { x: 95, y: 110, label: 'Americas', active: activeRegion === 'Americas' },
                    { x: 330, y: 95, label: 'Europe & UK', active: activeRegion === 'Europe & UK' },
                    { x: 435, y: 160, label: 'Middle East & Africa', active: activeRegion === 'Middle East & Africa' },
                    { x: 545, y: 115, label: 'Asia-Pacific', active: activeRegion === 'Asia-Pacific' },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.active ? 15 : 9}
                        fill={node.active ? 'rgba(242,140,40,0.28)' : 'rgba(255,255,255,0.08)'}
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.active ? 6 : 4}
                        fill={node.active ? '#F28C28' : '#94A3B8'}
                      />
                      <text
                        x={node.x}
                        y={node.y - 18}
                        textAnchor="middle"
                        fill={node.active ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="11"
                        fontWeight={node.active ? '700' : '500'}
                        fontFamily="Inter, sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRegion.region}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 pt-4 border-t border-white/10"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Operational Scope
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {selectedRegion.role}
                  </p>
                  <div className="mt-3 text-xs font-mono text-[#F28C28]">
                    Primary Gateways: {selectedRegion.corridors}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: Why Businesses Choose NEON (Editorial 2x2 Architectural Matrix) */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Enterprise Value"
            title="Why Businesses Choose NEON"
            subtitle="Built for procurement directors, operations leads, and commercial importers who require predictable cross-border execution."
          />

          <div className="mt-14 border-t border-b border-slate-200 grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {WHY_NEON_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`p-8 sm:p-10 flex items-start gap-6 ${
                  idx >= 2 ? 'md:border-t md:border-slate-200' : ''
                }`}
              >
                <span className="font-display text-3xl font-extrabold text-[#D96B16]/85 leading-none shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#073D2E] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5B53] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: Trusted by Businesses Worldwide */}
      <section className="py-20 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Industry Alignment"
            title="Trusted by Businesses Worldwide"
            subtitle="NEON supports commercial trade and supply chain operations across diverse B2B industrial and distribution sectors."
          />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENTERPRISE_SECTORS.map((item, idx) => (
              <motion.div
                key={item.sector}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white border border-slate-200 border-t-2 border-t-[#073D2E] rounded-lg p-6 hover:border-t-[#D96B16] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-5 h-5 text-[#073D2E]" />
                    <h3 className="font-display text-base font-bold text-[#073D2E]">
                      {item.sector}
                    </h3>
                  </div>
                  <Check className="w-4 h-4 text-[#D96B16]" />
                </div>
                <p className="text-sm text-[#4B5B53] leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

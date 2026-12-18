import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe2, MapPin, ShieldCheck, Building2, Check } from 'lucide-react';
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
      <section id="network" className="py-20 lg:py-24 bg-[#10243A] text-white relative overflow-hidden">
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
            <div className="lg:col-span-5 flex flex-col gap-3">
              {NETWORK_REGIONS.map((item) => {
                const isSelected = item.region === activeRegion;
                return (
                  <button
                    key={item.region}
                    type="button"
                    onClick={() => setActiveRegion(item.region)}
                    className={`text-left p-5 rounded-md border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#174A70] border-[#25B9D1] text-white'
                        : 'bg-white/[0.04] border-white/15 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-white">
                        {item.region}
                      </span>
                      <MapPin
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#25B9D1]' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <p className="text-xs text-[#25B9D1] font-mono mt-1.5">
                      {item.corridors}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Global Network Schematic Visualization */}
            <div className="lg:col-span-7 bg-[#0c1b2c] border border-white/15 rounded-md p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <Globe2 className="w-5 h-5 text-[#25B9D1]" />
                  <span className="font-display font-bold text-lg text-white">
                    {selectedRegion.region} Trade Corridor
                  </span>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#25B9D1]/15 text-[#25B9D1]">
                  Active Gateway
                </span>
              </div>

              {/* Clean Architectural SVG Route Map */}
              <div className="my-4 bg-[#10243A] border border-white/10 rounded p-4 overflow-hidden">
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
                    stroke="#25B9D1"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <path
                    d="M 330 95 Q 440 45 545 115"
                    fill="none"
                    stroke="#25B9D1"
                    strokeWidth="2"
                  />
                  <path
                    d="M 330 95 Q 370 165 435 160"
                    fill="none"
                    stroke="#174A70"
                    strokeWidth="2"
                  />
                  <path
                    d="M 95 110 Q 260 185 435 160"
                    fill="none"
                    stroke="rgba(37,185,209,0.45)"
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
                        r={node.active ? 14 : 9}
                        fill={node.active ? 'rgba(37,185,209,0.25)' : 'rgba(255,255,255,0.08)'}
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.active ? 6 : 4}
                        fill={node.active ? '#25B9D1' : '#94A3B8'}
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

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Operational Scope
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedRegion.role}
                </p>
                <div className="mt-3 text-xs font-mono text-[#25B9D1]">
                  Primary Gateways: {selectedRegion.corridors}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: Why Businesses Choose NEON */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Enterprise Value"
            title="Why Businesses Choose NEON"
            subtitle="Built for procurement directors, operations leads, and commercial importers who require predictable cross-border execution."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_NEON_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 rounded-md border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded bg-[#F4F7FA] border border-slate-200 flex items-center justify-center text-[#174A70] mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#10243A] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#526577] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: Trusted by Businesses Worldwide */}
      <section className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200/80">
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
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white border border-slate-200 rounded-md p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-5 h-5 text-[#174A70]" />
                    <h3 className="font-display text-base font-bold text-[#10243A]">
                      {item.sector}
                    </h3>
                  </div>
                  <Check className="w-4 h-4 text-[#25B9D1]" />
                </div>
                <p className="text-sm text-[#526577] leading-relaxed">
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

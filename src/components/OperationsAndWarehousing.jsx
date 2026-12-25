import React from 'react';
import { motion } from 'framer-motion';
import {
  Factory,
  FileCheck,
  Ship,
  ShieldCheck,
  Warehouse,
  ChevronRight,
  Layers,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  SUPPLY_CHAIN_STAGES,
  WORKFLOW_STEPS,
  WAREHOUSE_CAPABILITIES,
} from '../data/tradeData';

const STAGE_ICONS = [Factory, FileCheck, Ship, ShieldCheck, Warehouse];

export default function OperationsAndWarehousing() {
  return (
    <>
      {/* SECTION 10: End-to-End Logistics Supply Chain Operations */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Operational Architecture"
            title="End-to-End Logistics Supply Chain Operations"
            subtitle="Coordinated physical movement and regulatory handoffs from factory gate to final receiving dock."
          />

          {/* Horizontal Supply-Chain Process Visualization */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {SUPPLY_CHAIN_STAGES.map((item, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              return (
                <motion.div
                  key={item.stage}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative bg-[#F5F7F5] border border-slate-200 rounded-lg p-6 flex flex-col justify-between hover:border-[#D96B16]/60 hover:bg-white transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-md bg-[#073D2E] text-[#F28C28] flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#4B5B53]">
                        STAGE 0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#073D2E]">
                      {item.stage}
                    </h3>
                    <div className="text-xs font-semibold text-[#D96B16] mt-1 mb-2.5">
                      {item.sublabel}
                    </div>
                    <p className="text-xs text-[#4B5B53] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  {idx < SUPPLY_CHAIN_STAGES.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-slate-300 items-center justify-center text-[#073D2E] shadow-xs">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: How NEON Global Trade Works */}
      <section className="py-20 lg:py-24 bg-[#F5F7F5] border-b border-slate-200/80 bg-architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Engagement Model"
                title="How NEON Global Trade Works"
                subtitle="A disciplined four-step commercial workflow built for predictability, accountability, and speed."
              />
            </div>

            <div className="lg:col-span-8 space-y-5">
              {WORKFLOW_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex items-start gap-6 hover:border-[#073D2E]/35 transition-colors"
                >
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#D96B16] leading-none shrink-0">
                    {step.number}
                  </div>
                  <div className="border-l border-slate-200 pl-6">
                    <h3 className="font-display text-xl font-bold text-[#073D2E] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4B5B53] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: Warehousing & Distribution */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Storage & Fulfillment"
                title="Warehousing & Distribution"
                subtitle="Port-adjacent storage, bonded inventory staging, and regional distribution engineered for uninterrupted supply."
              />

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {WAREHOUSE_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="py-4 flex items-start gap-3.5">
                    <Layers className="w-5 h-5 text-[#D96B16] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#073D2E]">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#4B5B53] mt-1 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#073D2E] group shadow-sm">
                <img
                  src="/images/warehouse-distribution.jpg"
                  alt="Modern high-bay international logistics warehouse and distribution center interior"
                  className="w-full h-[460px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

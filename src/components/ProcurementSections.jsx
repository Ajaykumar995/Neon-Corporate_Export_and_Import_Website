import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROCUREMENT_STEPS, PROCUREMENT_ADVANTAGES } from '../data/tradeData';

export default function ProcurementSections() {
  return (
    <>
      {/* SECTION 5: Procurement Solutions */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Strategic Sourcing"
            title="Procurement Solutions"
            subtitle="Structured global procurement designed to align technical specifications, supplier reliability, and landed-cost discipline."
          />

          <div className="mt-14 relative">
            {/* Horizontal connecting line on desktop */}
            <div className="hidden lg:block absolute top-7 left-8 right-8 h-[2px] bg-slate-200 z-0" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {PROCUREMENT_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col group"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-14 h-14 rounded-lg bg-[#073D2E] text-white font-display font-bold text-lg flex items-center justify-center border-4 border-white shadow-sm group-hover:bg-[#D96B16] transition-colors">
                      {item.step}
                    </div>
                    {idx < PROCUREMENT_STEPS.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#D96B16] hidden lg:block ml-auto mr-2" />
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#073D2E] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5B53] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Why Choose Our Procurement Network? */}
      <section id="about" className="scroll-mt-20 py-20 lg:py-24 bg-[#F5F7F5] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left: Visual & Editorial Summary */}
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Sourcing Advantage"
                title="Why Choose Our Procurement Network?"
                subtitle="NEON bridges international buyers and audited manufacturers with commercial transparency, multi-region redundancy, and unified logistics."
              />

              <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#073D2E] aspect-[16/10] shadow-sm group">
                <img
                  src="/images/intermodal-hub.jpg"
                  alt="Aerial view of intermodal maritime container terminal and gantry cranes"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right: 4 Structured Advantage Blocks */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
              {PROCUREMENT_ADVANTAGES.map((adv, idx) => (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white p-6 rounded-lg border border-slate-200 border-l-4 border-l-[#D96B16] hover:shadow-[0_8px_24px_rgba(7,61,46,0.06)] transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-[#073D2E] shrink-0" />
                    <h3 className="font-display text-base font-bold text-[#073D2E]">
                      {adv.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4B5B53] leading-relaxed">
                    {adv.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

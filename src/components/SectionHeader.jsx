import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const isCenter = align === 'center';
  return (
    <div className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] mb-3 ${
            dark ? 'text-[#F28C28]' : 'text-[#D96B16]'
          }`}
        >
          <span className="w-6 h-[2px] bg-[#F28C28] inline-block rounded-full" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight ${
          dark ? 'text-white' : 'text-[#073D2E]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#4B5B53]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

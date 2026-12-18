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
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] mb-3 ${
            dark ? 'text-[#25B9D1]' : 'text-[#174A70]'
          }`}
        >
          <span className="w-5 h-[2px] bg-[#25B9D1] inline-block" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight ${
          dark ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#526577]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

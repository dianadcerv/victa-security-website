import React from 'react';
import { CLEAR_ARMOR_TESTING } from '../data/samRegistration';

function SectionLabel({ children }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 border-b-2 border-amber-500 pb-1 w-fit mb-3">
      {children}
    </div>
  );
}

export default function ClearArmorTestingSection() {
  return (
    <section className="capabilities-card clear-armor-testing rounded-lg border border-slate-800 bg-slate-900/40 p-5 sm:p-6 min-w-0 break-inside-avoid">
      <SectionLabel>{CLEAR_ARMOR_TESTING.sectionTitle}</SectionLabel>
      <p className="text-slate-500 text-xs leading-relaxed mb-4 max-w-3xl">{CLEAR_ARMOR_TESTING.attributionNote}</p>
      <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 min-w-0 text-sm text-slate-300">
        {CLEAR_ARMOR_TESTING.items.map((item) => (
          <li key={item} className="flex gap-2 min-w-0 items-start">
            <span className="text-amber-500 shrink-0 leading-snug" aria-hidden>
              ·
            </span>
            <span className="min-w-0 break-words leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
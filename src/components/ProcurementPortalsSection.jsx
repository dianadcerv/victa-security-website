import React from 'react';
import { PROCUREMENT_PORTALS, TRANSIT_SHELTER_GLASS } from '../data/samRegistration';

function SectionLabel({ children }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 border-b-2 border-amber-500 pb-1 w-fit mb-4">
      {children}
    </div>
  );
}

export default function ProcurementPortalsSection() {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900/40 p-6 md:p-8 space-y-8">
      <div>
        <SectionLabel>Procurement portals & registrations</SectionLabel>
        <p className="text-slate-400 text-sm max-w-3xl">
          Victa Security Solutions LLC is registered where federal, regional transit, and Illinois state buyers look up
          vendors.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <ul className="space-y-6 lg:pr-4">
          {PROCUREMENT_PORTALS.map((portal) => (
            <li key={portal.id} className="space-y-2">
              <h3 className="font-bold text-slate-100 text-sm">{portal.title}</h3>
              <ul className="space-y-1 text-slate-300 text-sm list-disc pl-5">
                {portal.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {portal.note ? <p className="text-slate-500 text-xs leading-relaxed">{portal.note}</p> : null}
            </li>
          ))}
        </ul>
        <figure className="m-0 mx-auto w-full max-w-md overflow-hidden rounded-lg border border-slate-700 lg:justify-self-center">
          <div className="flex aspect-[3/4] max-h-[28rem] items-center justify-center bg-slate-900">
            <img
              src={TRANSIT_SHELTER_GLASS.src}
              alt={TRANSIT_SHELTER_GLASS.alt}
              className="mx-auto h-full w-full max-h-[28rem] object-cover object-center"
              loading="lazy"
            />
          </div>
          <figcaption className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/50">
            <p className="text-xs text-slate-500">{TRANSIT_SHELTER_GLASS.caption}</p>
            <p className="text-slate-300 text-sm leading-relaxed">{TRANSIT_SHELTER_GLASS.lead}</p>
            <p className="text-slate-400 text-sm leading-relaxed">{TRANSIT_SHELTER_GLASS.contrast}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
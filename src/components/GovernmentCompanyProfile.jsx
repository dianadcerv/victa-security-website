import React from 'react';
import CodeDefinitionList from './CodeDefinitionList';
import {
  AFFILIATIONS,
  NAICS_CODES,
  NIGP_CODES,
  PROCUREMENT_PORTALS,
  PRODUCT_SERVICE_CODES,
  SAM_REGISTRATION,
  VICTA_CONTACT,
  formatPhysicalAddress,
} from '../data/samRegistration';

function SectionLabel({ children }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 border-b-2 border-amber-500 pb-1 w-fit mb-3">
      {children}
    </div>
  );
}

function CompanyRegistrationBlock({ compact = false }) {
  const addressLine = formatPhysicalAddress();

  return (
    <div className={`space-y-4 min-w-0 ${compact ? 'text-sm' : ''}`}>
      <SectionLabel>Company & registration info</SectionLabel>
      <dl className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        {[
          ['Legal name', SAM_REGISTRATION.legalName],
          ['UEI', SAM_REGISTRATION.uei],
          ['CAGE code', SAM_REGISTRATION.cageCode],
          ['SAM.gov status', SAM_REGISTRATION.samStatus],
          ['Ownership', SAM_REGISTRATION.ownership],
          ['Service area', SAM_REGISTRATION.serviceArea],
          ['Business address', addressLine],
        ].map(([label, value]) => (
          <div key={label} className={label === 'Business address' && !compact ? 'sm:col-span-2' : ''}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="text-slate-100 font-medium mt-0.5 leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Registrations</div>
        {PROCUREMENT_PORTALS.map((portal) => (
          <div key={portal.id} className="min-w-0">
            <p className="font-semibold text-slate-100 text-sm leading-snug">{portal.title}</p>
            <ul className="mt-1 space-y-0.5 text-slate-400 text-xs leading-relaxed list-disc pl-4">
              {portal.lines.map((line) => (
                <li key={line} className="break-words">
                  {line}
                </li>
              ))}
            </ul>
            {portal.note ? <p className="mt-1 text-slate-500 text-[11px] leading-relaxed">{portal.note}</p> : null}
          </div>
        ))}
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Affiliations</div>
        <p className="text-slate-300 text-sm leading-relaxed">{AFFILIATIONS}</p>
      </div>
      <div className="capabilities-sidebar-contact rounded border-t-[3px] border-amber-500 bg-slate-950 p-3 text-slate-300 text-sm">
        <strong className="text-white">{VICTA_CONTACT.name}</strong>, {VICTA_CONTACT.title}
        <br />
        <a href={`mailto:${VICTA_CONTACT.email}`} className="text-amber-400 hover:text-amber-300">
          {VICTA_CONTACT.email}
        </a>
        <br />
        <a href={`tel:${VICTA_CONTACT.phoneTel}`} className="hover:text-white">
          {VICTA_CONTACT.phone}
        </a>
        <br />
        <a href={VICTA_CONTACT.websiteUrl} className="text-amber-400 hover:text-amber-300">
          {VICTA_CONTACT.website}
        </a>
      </div>
    </div>
  );
}

function IndustryCodesBlock({ compact = false }) {
  return (
    <div className={`space-y-5 min-w-0 ${compact ? 'text-sm' : ''}`}>
      <SectionLabel>Industry & commodity codes</SectionLabel>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">NAICS (federal)</div>
        <CodeDefinitionList items={NAICS_CODES} codeClassName="shrink-0 w-[3.25rem] font-semibold text-slate-100 tabular-nums" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          NIGP class-item codes (state, local and schools)
        </div>
        <CodeDefinitionList items={NIGP_CODES} codeClassName="shrink-0 w-[3.25rem] font-semibold text-slate-100 tabular-nums" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Product Service Codes (PSC)</div>
        <ul className="space-y-2 text-slate-300">
          {PRODUCT_SERVICE_CODES.map((entry) => (
            <li key={entry.code} className="flex gap-2 items-start min-w-0 text-sm">
              <span className="font-semibold text-slate-100 tabular-nums shrink-0">{entry.code}</span>
              <span className="min-w-0 break-words text-slate-400">
                {entry.title}
                {entry.primary ? (
                  <span className="ml-1 text-[11px] font-semibold uppercase text-amber-500 whitespace-nowrap">(primary)</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Unified company + codes profile: full width on /government, sidebar stack on capabilities. */
export default function GovernmentCompanyProfile({ variant = 'full', className = '' }) {
  const shell =
    variant === 'sidebar'
      ? 'capabilities-sidebar-panel capabilities-card rounded-lg border border-slate-700 bg-slate-900/40 p-5 sm:p-6 space-y-8 min-w-0 overflow-hidden'
      : 'capabilities-card rounded-lg border border-slate-800 bg-slate-900/40 p-6 md:p-8 min-w-0';

  if (variant === 'sidebar') {
    return (
      <aside className={`${shell} lg:mt-0 ${className}`}>
        <CompanyRegistrationBlock compact />
        <hr className="border-slate-700" />
        <IndustryCodesBlock compact />
      </aside>
    );
  }

  return (
    <section className={`${shell} ${className}`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start">
        <CompanyRegistrationBlock />
        <IndustryCodesBlock />
      </div>
    </section>
  );
}
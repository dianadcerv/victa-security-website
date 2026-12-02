import React from 'react';
import ClearArmorTestingSection from './ClearArmorTestingSection';
import GovernmentCompanyProfile from './GovernmentCompanyProfile';
import {
  CAPABILITIES_AUDIENCES,
  CAPABILITIES_FOOTER_CTA,
  CAPABILITIES_NARRATIVE,
  CAPABILITIES_TAGLINE,
  CAPABILITIES_WHAT_WE_DO,
  CLEAR_ARMOR_HIGHLIGHTS,
  CLEAR_ARMOR_IN_USE_PHOTOS,
  CLEAR_ARMOR_PRODUCTS_NOTE,
  MANUFACTURER_PAST_PERFORMANCE,
  SAM_REGISTRATION,
  VICTA_CONTACT,
  VICTA_READINESS_INTRO,
  VICTA_READINESS_PHOTOS,
} from '../data/samRegistration';

function SectionLabel({ children }) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 border-b-2 border-amber-500 pb-1 w-fit mb-3">
      {children}
    </div>
  );
}

function UsFlagIcon({ className = 'h-7 w-auto' }) {
  return (
    <svg className={className} viewBox="0 0 54 28.42" role="img" aria-label="United States flag">
      <rect x="0" y="0" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="2.186" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="4.372" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="6.558" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="8.745" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="10.931" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="13.117" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="15.303" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="17.489" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="19.675" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="21.862" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="24.048" width="54" height="2.236" fill="#FFFFFF" />
      <rect x="0" y="26.234" width="54" height="2.236" fill="#B22234" />
      <rect x="0" y="0" width="21.6" height="15.303" fill="#3C3B6E" />
    </svg>
  );
}

export function CapabilitiesStatementHeader({ showFlag = true }) {
  return (
    <div className="capabilities-card rounded-lg border border-slate-800 bg-slate-900/60 overflow-hidden">
      <div className="capabilities-print-header-band border-b-[5px] border-amber-500 bg-[#0F172A] px-5 py-6 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500">Capabilities statement</p>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">{SAM_REGISTRATION.legalName}</h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl">{CAPABILITIES_TAGLINE}</p>
          </div>
          {showFlag ? (
            <div className="flex items-center gap-3 text-slate-300 text-sm md:text-right shrink-0">
              <UsFlagIcon className="h-[1.75rem] w-auto border border-white/80" />
              <div>
                <p className="font-bold text-white text-base">{SAM_REGISTRATION.locationTagline}</p>
                {SAM_REGISTRATION.roles.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function CapabilitiesStatement({
  layout = 'stacked',
  showPhotos = true,
  showFooterCta = true,
  includeCompanyProfile = true,
}) {
  const rootClass =
    layout === 'document'
      ? 'capabilities-statement min-w-0 overflow-x-hidden flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(16rem,20rem)_minmax(0,1fr)] xl:grid-cols-[minmax(17.5rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-8'
      : 'capabilities-statement space-y-8 min-w-0 overflow-x-hidden';

  const mainColumnClass = layout === 'document' ? 'space-y-8 min-w-0 lg:mt-0' : 'space-y-8 min-w-0';

  return (
    <div className={rootClass}>
      {layout === 'document' && includeCompanyProfile ? (
        <div className="min-w-0 lg:mt-0 lg:self-start">
          <GovernmentCompanyProfile variant="sidebar" className="lg:sticky lg:top-28 lg:mt-0" />
        </div>
      ) : null}

      <div className={mainColumnClass}>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="capabilities-card rounded-lg border border-slate-800 bg-slate-900/40 p-6">
            <SectionLabel>The problem</SectionLabel>
            <p className="text-slate-300 text-sm leading-relaxed">{CAPABILITIES_NARRATIVE.problem}</p>
          </section>
          <section className="capabilities-card rounded-lg border border-slate-800 bg-slate-900/40 p-6">
            <SectionLabel>How we help</SectionLabel>
            <p className="text-slate-300 text-sm leading-relaxed">{CAPABILITIES_NARRATIVE.howWeHelp}</p>
          </section>
        </div>

        <section className="capabilities-card rounded-lg border border-slate-800 bg-slate-900/40 p-6 space-y-4">
          <SectionLabel>What we do</SectionLabel>
          <div className="grid gap-4 sm:grid-cols-2">
            {CAPABILITIES_WHAT_WE_DO.map((item) => (
              <div key={item.title} className={item.fullWidth ? 'sm:col-span-2' : ''}>
                <h3 className="font-bold text-slate-100 text-sm mb-1">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="capabilities-highlight-band capabilities-card grid gap-4 rounded-lg bg-[#0F172A] p-6 sm:grid-cols-2 text-slate-300 text-sm min-w-0">
          {CLEAR_ARMOR_HIGHLIGHTS.map((item) => (
            <div key={item.title}>
              <h3 className="font-bold text-white text-sm mb-1">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <SectionLabel>Who this is for</SectionLabel>
          <div className="grid gap-4 md:grid-cols-3">
            {CAPABILITIES_AUDIENCES.map((card) => (
              <div
                key={card.title}
                className={`capabilities-card rounded-lg border border-slate-700 border-t-[3px] p-4 ${
                  card.accent ? 'border-t-amber-500' : 'border-t-slate-100'
                } bg-slate-900/40`}
              >
                <h3 className="font-extrabold text-slate-100 text-sm mb-1">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionLabel>Readiness & trauma response</SectionLabel>
          <p className="text-slate-400 text-sm max-w-3xl leading-relaxed">{VICTA_READINESS_INTRO}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {VICTA_READINESS_PHOTOS.map((photo) => (
              <figure key={photo.src} className="capabilities-card m-0 overflow-hidden rounded-lg border border-slate-700">
                <div className="aspect-[4/3] bg-slate-900">
                  <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <figcaption className="px-3 py-2 text-xs text-slate-500">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="capabilities-card rounded-lg border border-amber-500/40 border-t-4 border-t-amber-500 bg-slate-900/50 p-6">
          <SectionLabel>{MANUFACTURER_PAST_PERFORMANCE.sectionTitle}</SectionLabel>
          <p className="text-slate-500 text-xs mb-3">{MANUFACTURER_PAST_PERFORMANCE.intro}</p>
          <div className="grid gap-4 md:grid-cols-2 text-sm text-slate-300">
            {MANUFACTURER_PAST_PERFORMANCE.projects.map((project) => (
              <div key={project.name}>
                <p>
                  <span className="font-semibold text-slate-100">{project.name}</span>
                  {project.year ? ` (${project.year}).` : '.'} {project.description}
                </p>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs mt-4">{MANUFACTURER_PAST_PERFORMANCE.confidentialityNote}</p>
        </section>

        <ClearArmorTestingSection />

        {showPhotos ? (
          <section className="space-y-4">
            <SectionLabel>Clear-Armor in use</SectionLabel>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CLEAR_ARMOR_IN_USE_PHOTOS.map((photo) => (
                <figure key={photo.src} className="capabilities-card m-0 flex h-full flex-col overflow-hidden rounded-lg border border-slate-700">
                  <div className="aspect-[4/5] bg-slate-900">
                    <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover object-center" loading="lazy" />
                  </div>
                  <figcaption className="px-3 py-2 text-xs text-slate-500">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <p className="text-slate-400 text-xs leading-relaxed">
          <span className="font-semibold text-slate-200">Clear-Armor products we work with:</span> {CLEAR_ARMOR_PRODUCTS_NOTE}
        </p>

        {showFooterCta ? (
          <div className="capabilities-print-footer-cta capabilities-card rounded-lg border border-slate-800 bg-[#0F172A] px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t-4 border-t-amber-500">
            <p className="font-bold text-white text-lg">{CAPABILITIES_FOOTER_CTA}</p>
            <div className="text-slate-300 text-sm text-left sm:text-right">
              <p>
                <span className="font-semibold text-white">{VICTA_CONTACT.name}</span>, {VICTA_CONTACT.title} ·{' '}
                {VICTA_CONTACT.email}
              </p>
              <p>
                {VICTA_CONTACT.phone} ·{' '}
                <a href={VICTA_CONTACT.websiteUrl} className="text-amber-400 hover:text-amber-300">
                  {VICTA_CONTACT.website}
                </a>
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
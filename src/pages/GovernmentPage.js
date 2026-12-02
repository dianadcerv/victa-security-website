import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Download, Mail, ChevronRight, FileText } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import CapabilitiesStatement, { CapabilitiesStatementHeader } from '../components/CapabilitiesStatement';
import ProcurementPortalsSection from '../components/ProcurementPortalsSection';
import { useConsultation } from '../context/ConsultationContext';
import {
  CAPABILITY_STATEMENT_PATH,
  CONTRACTING_EMAIL,
  PRODUCT_SERVICE_CODES,
  SHOW_CAPABILITY_STATEMENT_SECTION,
  VICTA_CONTACT,
  formatPhysicalAddress,
  SAM_REGISTRATION,
} from '../data/samRegistration';

export default function GovernmentPage() {
  const { openConsultation } = useConsultation();
  const addressLine = formatPhysicalAddress();

  return (
    <>
      <PageMeta
        title="Government Contracting | Victa Security Solutions"
        description="Victa Security Solutions LLC: SAM.gov All Awards registration through Nov 2, 2027. UEI GWNWAAESCLE6, CAGE 277J8. Woman-owned business (working toward certification). Clear-Armor Ambassador and specialty subcontractor in Illinois, Indiana, and Wisconsin."
      />

      <header className="pt-32 pb-12 px-6 border-b border-slate-800">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 text-sm font-semibold">
            <Building2 size={16} aria-hidden />
            SAM.gov registered
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Government contracting</h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            Victa Security Solutions LLC is registered in SAM.gov (All Awards, active through Nov 2, 2027), the NITA / RTA
            Chicago Supplier Portal, and Illinois BidBuy / IPG. We support federal, state, and local buyers and prime
            contractors as a specialty subcontractor and Clear-Armor Ambassador.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/government/capabilities"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition"
            >
              <FileText size={20} aria-hidden />
              View digital capabilities statement
              <ArrowRight size={18} aria-hidden />
            </Link>
            <a
              href={`mailto:${CONTRACTING_EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 rounded-lg font-semibold text-slate-300 hover:border-amber-500 hover:text-amber-500 transition"
            >
              <Mail size={18} aria-hidden />
              {CONTRACTING_EMAIL}
            </a>
          </div>
        </div>
      </header>

      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto space-y-10">
          <CapabilitiesStatementHeader showFlag />

          <div className="p-6 rounded-lg border border-slate-800 bg-slate-900/40">
            <h2 className="text-lg font-bold mb-4">Registration snapshot</h2>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {[
                ['Legal name', SAM_REGISTRATION.legalName],
                ['UEI', SAM_REGISTRATION.uei],
                ['CAGE code', SAM_REGISTRATION.cageCode],
                ['SAM.gov status', SAM_REGISTRATION.samStatus],
                ['Ownership', SAM_REGISTRATION.ownership],
                ['Service area', SAM_REGISTRATION.serviceArea],
                ['Business address', addressLine],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
                  <dd className="text-slate-100 font-medium mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 pt-4 border-t border-slate-800">
              <h3 className="text-xs uppercase tracking-wide text-slate-500 mb-2">Product Service Codes (PSC)</h3>
              <ul className="space-y-2">
                {PRODUCT_SERVICE_CODES.map((entry) => (
                  <li key={entry.code} className="flex gap-2 text-slate-300 text-sm">
                    <ChevronRight className="text-amber-500 flex-shrink-0 mt-0.5" size={16} aria-hidden />
                    <span>
                      <span className="font-semibold text-slate-100">{entry.code}</span>: {entry.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <CapabilitiesStatement layout="stacked" showPhotos showFooterCta />
        </div>
      </section>

      <section className="py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto">
          <ProcurementPortalsSection />
        </div>
      </section>

      {SHOW_CAPABILITY_STATEMENT_SECTION ? (
        <section className="py-12 px-6 border-t border-slate-800">
          <div className="max-w-6xl mx-auto text-center">
            <a
              href={CAPABILITY_STATEMENT_PATH}
              download
              className="inline-flex items-center gap-3 px-6 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition"
            >
              <Download size={20} aria-hidden />
              Download capability statement (PDF)
            </a>
          </div>
        </section>
      ) : null}

      <section className="py-16 px-6 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-4xl mx-auto bg-amber-500/10 border border-amber-500/30 rounded-lg p-10 space-y-6">
          <h2 className="text-2xl font-bold text-center">Contracting contact</h2>
          <p className="text-slate-300 text-center">
            For teaming, quotes, or assessment requests related to government needs, reach out directly or use the digital
            capabilities statement for procurement teams.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${VICTA_CONTACT.email}`}
              className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-semibold"
            >
              <Mail size={18} aria-hidden />
              {VICTA_CONTACT.email}
            </a>
            <a
              href={`tel:${VICTA_CONTACT.phoneTel}`}
              className="inline-flex items-center gap-2 text-slate-300 hover:text-amber-500 font-semibold"
            >
              {VICTA_CONTACT.phone}
            </a>
            <Link
              to="/government/capabilities"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 rounded-lg font-semibold text-slate-300 hover:border-amber-500 hover:text-amber-500 transition"
            >
              Capabilities statement
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <p className="text-center">
            <button
              type="button"
              onClick={() => openConsultation('Government / contracting inquiry')}
              className="text-sm text-slate-400 hover:text-amber-500 underline-offset-2 hover:underline"
            >
              Open the consultation form now
            </button>
          </p>
        </div>
      </section>
    </>
  );
}
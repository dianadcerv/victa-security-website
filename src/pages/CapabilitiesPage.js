import React, { useCallback, useState } from 'react';
import { Copy, Download, Mail, Phone, Printer } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import CapabilitiesStatement, { CapabilitiesStatementHeader } from '../components/CapabilitiesStatement';
import {
  CAPABILITY_STATEMENT_PATH,
  PROCUREMENT_IDENTIFIER_CLIPBOARD,
  SAM_REGISTRATION,
  SHOW_CAPABILITY_STATEMENT_SECTION,
  VICTA_CONTACT,
} from '../data/samRegistration';
import '../styles/capabilities-print.css';

export default function CapabilitiesPage() {
  const [copyFeedback, setCopyFeedback] = useState('');

  const handleCopyIds = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROCUREMENT_IDENTIFIER_CLIPBOARD);
      setCopyFeedback('Copied');
      window.setTimeout(() => setCopyFeedback(''), 2000);
    } catch {
      setCopyFeedback('Copy failed');
      window.setTimeout(() => setCopyFeedback(''), 2000);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="capabilities-print-root">
      <PageMeta
        title="Capabilities Statement | Victa Security Solutions"
        description="Digital capabilities statement for Victa Security Solutions LLC. UEI GWNWAAESCLE6, CAGE 277J8. Clear-Armor Ambassador and specialty subcontractor serving Illinois, Indiana, and Wisconsin."
      />

      <div className="capabilities-print-hide border-b border-slate-800 bg-slate-950/95 sticky top-[4.25rem] z-40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${VICTA_CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              <Mail size={18} aria-hidden />
              Email
            </a>
            <a
              href={`tel:${VICTA_CONTACT.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-amber-500 hover:text-amber-400"
            >
              <Phone size={18} aria-hidden />
              Call
            </a>
            <button
              type="button"
              onClick={handleCopyIds}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-amber-500 hover:text-amber-400"
            >
              <Copy size={18} aria-hidden />
              {copyFeedback || 'Copy UEI & CAGE'}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:border-amber-500 hover:text-amber-400"
            >
              <Printer size={18} aria-hidden />
              Print / Save PDF
            </button>
            {SHOW_CAPABILITY_STATEMENT_SECTION ? (
              <a
                href={CAPABILITY_STATEMENT_PATH}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-amber-500/50 px-4 py-2.5 text-sm font-semibold text-amber-400 hover:bg-amber-500/10"
              >
                <Download size={18} aria-hidden />
                Download PDF
              </a>
            ) : null}
          </div>
          <p className="text-xs text-slate-500 font-mono sm:text-right">
            {SAM_REGISTRATION.uei} · CAGE {SAM_REGISTRATION.cageCode}
          </p>
        </div>
      </div>

      <header className="pt-24 pb-8 px-4 md:px-6 capabilities-print-hide">
        <div className="max-w-6xl mx-auto">
          <CapabilitiesStatementHeader />
        </div>
      </header>

      <main className="capabilities-surface pb-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto print:max-w-none">
          <CapabilitiesStatement layout="document" showPhotos showFooterCta />
        </div>
      </main>
    </div>
  );
}
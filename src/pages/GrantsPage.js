import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, CalendarClock, ChevronRight, ClipboardList, Heart, Landmark, Mail, Wrench } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import GrantEligibilityQuiz from '../components/grants/GrantEligibilityQuiz';
import GrantSignupForm from '../components/grants/GrantSignupForm';
import { useConsultation } from '../context/ConsultationContext';
import {
  DONATED_PLANNING_HOURS,
  DONATED_TIME_COPY,
  FOOTER_NOTE,
  FUNDING_ITEMS,
  GRANT_CONTACT_EMAIL,
  GRANT_INTEREST_LABEL,
  GRANT_META_DESCRIPTION,
  GRANT_META_TITLE,
  HELP_ITEMS,
  PACKET_ITEMS,
  TIMELINE_FOOTNOTE,
  TIMELINE_STEPS,
} from '../data/grantReady';

const primaryButton =
  'inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition';
const outlineButton =
  'inline-flex items-center gap-2 px-6 py-3 border border-slate-700 rounded-lg font-semibold text-slate-300 hover:border-amber-500 hover:text-amber-500 transition';

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-slate-300">
          <ChevronRight size={18} className="text-amber-500 flex-shrink-0 mt-1" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function GrantsPage() {
  const { openConsultation } = useConsultation();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.replace('#', ''));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  const openPlanningCall = () => openConsultation(GRANT_INTEREST_LABEL);

  return (
    <>
      <PageMeta title={GRANT_META_TITLE} description={GRANT_META_DESCRIPTION} />

      <header className="pt-32 pb-16 px-6 border-b border-slate-800">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 text-sm font-semibold">
            <Landmark size={16} aria-hidden />
            For Illinois nonprofits
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-4xl">
            Get Grant Ready: Security Funding for Illinois Nonprofits
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            Illinois 501(c)(3) organizations can win up to $150,000 per site for security upgrades. Start your 2027
            preparation now, with a free checklist and a free planning tool from Victa.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#signup" className={primaryButton}>
              Download the free checklist
              <ArrowRight size={18} aria-hidden />
            </a>
            <a href="#signup" className={outlineButton}>
              Notify me when the 2027 application opens
            </a>
          </div>
        </div>
      </header>

      <section id="eligibility" className="py-16 px-6 scroll-mt-24">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Quick eligibility check</h2>
          <p className="text-slate-300">Answer five questions to see where you stand. It takes about a minute.</p>
          <GrantEligibilityQuiz onContact={() => openConsultation(GRANT_INTEREST_LABEL)} />
        </div>
      </section>

      <section id="funding" className="py-16 px-6 bg-slate-900/50 border-y border-slate-800 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">What the grant can fund</h2>
            <BulletList items={FUNDING_ITEMS} />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">What goes in the application</h2>
            <BulletList items={PACKET_ITEMS} />
            <p className="text-slate-400">The checklist explains each item in plain English.</p>
          </div>
        </div>
      </section>

      <section id="timeline" className="py-16 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold">Your year at a glance</h2>
            <p className="text-xl text-slate-300">Start in winter, not in the spring.</p>
          </div>
          <ol className="grid md:grid-cols-5 gap-4">
            {TIMELINE_STEPS.map((step, index) => (
              <li
                key={step.when}
                className="flex flex-col p-6 bg-slate-900/50 rounded-lg border border-slate-800 hover:border-amber-500/50 transition"
              >
                <span className="flex items-center gap-2 text-amber-500 text-sm font-semibold mb-3">
                  <CalendarClock size={18} aria-hidden />
                  Step {index + 1}
                </span>
                <h3 className="font-semibold mb-2">{step.when}</h3>
                <p className="text-slate-300 text-sm">{step.what}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-slate-400">{TIMELINE_FOOTNOTE}</p>
        </div>
      </section>

      <section id="planner" className="py-16 px-6 bg-slate-900/50 border-y border-slate-800 scroll-mt-24">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 text-sm font-semibold">
            <Wrench size={16} aria-hidden />
            Coming in January
          </div>
          <h2 className="text-3xl font-bold">The Grant Ready planner</h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            Track your registrations, documents, and deadlines in one place. See your readiness score. Get guided prompts
            for the hardest part of the application. Free for Illinois nonprofits.
          </p>
          <a href="#signup" className={primaryButton}>
            <ClipboardList size={18} aria-hidden />
            Join the early-access list
          </a>
        </div>
      </section>

      <section id="help" className="py-16 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">How Victa helps</h2>
            <BulletList items={HELP_ITEMS} />
            <div className="flex flex-wrap gap-4 pt-2">
              <button type="button" onClick={openPlanningCall} className={primaryButton}>
                Request a donated planning call
              </button>
              <a href={`mailto:${GRANT_CONTACT_EMAIL}`} className={outlineButton}>
                <Mail size={18} aria-hidden />
                {GRANT_CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="p-8 bg-amber-500/10 border border-amber-500/30 rounded-lg space-y-4 self-start">
            <Heart className="text-amber-500" size={32} aria-hidden />
            <h3 className="text-2xl font-semibold">Donated planning time</h3>
            <p className="text-slate-300">{DONATED_TIME_COPY}</p>
            {DONATED_PLANNING_HOURS > 0 && (
              <p className="text-amber-500 font-semibold">
                {DONATED_PLANNING_HOURS} hours donated so far
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="signup" className="py-16 px-6 bg-slate-900/50 border-t border-slate-800 scroll-mt-24">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-bold">Get the free checklist</h2>
            <p className="text-slate-300">
              Tell us a little about your organization. You will also be on the early-access list for the Grant Ready
              planner.
            </p>
          </div>
          <GrantSignupForm />
        </div>
      </section>

      <section className="py-10 px-6 border-t border-slate-800">
        <p className="max-w-4xl mx-auto text-center text-sm text-slate-500">{FOOTER_NOTE}</p>
      </section>
    </>
  );
}

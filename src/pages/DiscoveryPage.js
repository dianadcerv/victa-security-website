import React from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function DiscoveryPage() {
  const [searchParams] = useSearchParams();
  const clientSlug = searchParams.get('client');

  if (clientSlug) {
    return <Navigate to={`/intake/${clientSlug}`} replace />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <PageMeta
        title="Client Discovery Intake | Victa Security Solutions"
        description="Private client discovery intake for Victa Security Solutions LLC. Scheduling links route here for tailored security assessment questions."
      />

      <main className="pt-32 pb-20 px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Client discovery intake</h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          This page supports private discovery questionnaires for clients who receive a personalized intake link from
          Victa Security Solutions LLC. If you were invited to complete a discovery form, use the link in your scheduling
          email so your responses are routed to the right project file.
        </p>
        <p className="text-slate-400">
          Looking for a security assessment instead?{' '}
          <Link to="/" className="text-amber-500 hover:text-amber-400 font-semibold">
            Visit the Victa home page
          </Link>{' '}
          to learn about assessment-first consulting for schools, companies, and municipalities.
        </p>
      </div>
      </main>
    </div>
  );
}
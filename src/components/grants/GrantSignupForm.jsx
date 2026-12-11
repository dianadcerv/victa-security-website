import React from 'react';
import { CheckCircle, Download } from 'lucide-react';
import FormField from '../FormField';
import { useGrantSignup } from '../../hooks/useGrantSignup';
import {
  GRANT_CHECKLIST_PATH,
  GRANT_CONTACT_EMAIL,
  SHOW_GRANT_CHECKLIST_DOWNLOAD,
  SIGNUP_CONFIRMATION,
  SIGNUP_FIELDS,
} from '../../data/grantReady';

export default function GrantSignupForm() {
  const { formData, status, submitting, handleInputChange, handleCheckboxChange, handleSubmit } = useGrantSignup();

  if (status === 'success') {
    return (
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-8 text-center space-y-4" role="status">
        <CheckCircle className="text-emerald-500 mx-auto" size={48} aria-hidden />
        <h3 className="text-xl font-semibold">Thank you</h3>
        <p className="text-slate-300">{SIGNUP_CONFIRMATION}</p>
        {SHOW_GRANT_CHECKLIST_DOWNLOAD && (
          <a
            href={GRANT_CHECKLIST_PATH}
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition"
          >
            <Download size={20} aria-hidden />
            Download the checklist now
          </a>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 space-y-4"
      noValidate={false}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {SIGNUP_FIELDS.filter((field) => ['firstName', 'lastName'].includes(field.id)).map((field) => (
          <FormField key={field.id} field={field} value={formData[field.id]} onChange={handleInputChange} />
        ))}
      </div>
      {SIGNUP_FIELDS.filter((field) => !['firstName', 'lastName'].includes(field.id)).map((field) => (
        <FormField
          key={field.id}
          field={field}
          value={formData[field.id]}
          onChange={handleInputChange}
          onCheckboxChange={handleCheckboxChange}
        />
      ))}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="grant-website">Website</label>
        <input
          id="grant-website"
          type="text"
          name="website"
          value={formData.website}
          onChange={handleInputChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full px-6 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Sending...' : 'Send me the checklist'}
      </button>

      {status === 'error' && (
        <p className="text-sm text-red-400 text-center" role="alert">
          There was an error submitting the form. Please try again, or email{' '}
          <a href={`mailto:${GRANT_CONTACT_EMAIL}?subject=Grant%20Ready%20checklist`} className="underline">
            {GRANT_CONTACT_EMAIL}
          </a>{' '}
          and we will send it to you.
        </p>
      )}
    </form>
  );
}

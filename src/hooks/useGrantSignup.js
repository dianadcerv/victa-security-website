import { useState } from 'react';
import { NOTIFY_OPTION } from '../data/grantReady';

const HUBSPOT_PORTAL_ID = process.env.REACT_APP_HUBSPOT_PORTAL_ID || '';
const HUBSPOT_GRANT_FORM_GUID = process.env.REACT_APP_HUBSPOT_GRANT_FORM_GUID || '';

function isSignupConfigured() {
  return Boolean(HUBSPOT_PORTAL_ID && HUBSPOT_GRANT_FORM_GUID);
}

const emptyForm = {
  firstName: '',
  lastName: '',
  organization: '',
  email: '',
  role: '',
  county: '',
  orgType: '',
  siteCount: '',
  notify: [NOTIFY_OPTION],
  // Honeypot: real visitors never see or fill this field.
  website: '',
};

/**
 * Sends the Grant Ready sign-up to a HubSpot form using the public Forms API.
 * Nothing secret is needed in the browser, only the portal ID and form ID.
 * HubSpot form fields expected: firstname, lastname, email, company, jobtitle, message.
 */
export function useGrantSignup() {
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('idle');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (id, option, checked) => {
    setFormData((prev) => {
      const current = Array.isArray(prev[id]) ? prev[id] : [];
      const next = checked ? [...current, option] : current.filter((item) => item !== option);
      return { ...prev, [id]: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.website) {
      setStatus('success');
      return;
    }

    setSubmitting(true);
    setStatus('idle');

    if (!isSignupConfigured()) {
      console.error('Grant sign-up is not configured (REACT_APP_HUBSPOT_PORTAL_ID / REACT_APP_HUBSPOT_GRANT_FORM_GUID).');
      setStatus('error');
      setSubmitting(false);
      return;
    }

    const wantsUpdates = formData.notify.includes(NOTIFY_OPTION);
    const message = [
      'Source: Grant Ready page',
      `Organization type: ${formData.orgType}`,
      `County: ${formData.county}`,
      `Number of sites: ${formData.siteCount}`,
      `Notify when 2027 application opens: ${wantsUpdates ? 'Yes' : 'No'}`,
      'Early access to Grant Ready planner: Yes',
    ].join('\n');

    const payload = {
      fields: [
        { name: 'firstname', value: formData.firstName },
        { name: 'lastname', value: formData.lastName },
        { name: 'email', value: formData.email },
        { name: 'company', value: formData.organization },
        { name: 'jobtitle', value: formData.role },
        { name: 'message', value: message },
      ],
      context: {
        pageUri: window.location.href,
        pageName: document.title,
      },
    };

    try {
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_GRANT_FORM_GUID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setStatus('success');
        setFormData(emptyForm);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting grant sign-up:', error);
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    formData,
    status,
    submitting,
    handleInputChange,
    handleCheckboxChange,
    handleSubmit,
  };
}

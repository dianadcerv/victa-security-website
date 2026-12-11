import { VICTA_CONTACT } from './samRegistration';

/**
 * Content and settings for the Grant Ready page (/grants).
 * Dates are expected, based on the 2025 state cycle. Update them when IEMA-OHS
 * publishes the next notice of funding opportunity.
 * Do not use em dashes in any copy here.
 */

export const GRANT_CONTACT_EMAIL = VICTA_CONTACT.email;

/** Must match the label added to INTEREST_OPTIONS in interestMap.js. */
export const GRANT_INTEREST_LABEL = 'Grant Vulnerability Assessment (VA)';

/** Checklist PDF shown after sign-up. Add the file to public/downloads/ and set the flag to true. */
export const GRANT_CHECKLIST_PATH = '/downloads/victa-grant-ready-checklist.pdf';
export const SHOW_GRANT_CHECKLIST_DOWNLOAD = false;

/**
 * Hours of planning time Victa has donated to nonprofits. The counter on the page
 * only appears when this is greater than zero. Update it as hours are logged.
 */
export const DONATED_PLANNING_HOURS = 0;

export const GRANT_META_TITLE = 'Grant Ready: Illinois Nonprofit Security Grants | Victa Security Solutions';
export const GRANT_META_DESCRIPTION =
  'Free tools for Illinois nonprofits preparing for the state security grant: an eligibility check, an expected timeline, and a plain-English application checklist from Victa Security Solutions.';

export const NOTIFY_OPTION = 'Notify me when the 2027 application opens';

export const QUIZ_QUESTIONS = [
  {
    id: 'c3',
    text: 'Are you a 501(c)(3) organization?',
    stopIf: 'no',
    stopMessage:
      'The state program is for 501(c)(3) organizations. Contact us and we will talk through other options.',
  },
  {
    id: 'illinois',
    text: 'Is the site you want to protect in Illinois?',
    stopIf: 'no',
    stopMessage: 'The state program is for Illinois sites only.',
  },
  {
    id: 'medical',
    text: 'Is your primary purpose medical or mental health services?',
    stopIf: 'yes',
    stopMessage:
      'The state program does not fund organizations whose primary purpose is medical or mental health services.',
  },
  {
    id: 'cook',
    text: 'Is your site in Cook County?',
    stopIf: null,
  },
  {
    id: 'prior',
    text: 'Have you received a state or federal security grant before?',
    help: 'Either answer is fine. You will be asked to list prior awards.',
    stopIf: null,
  },
];

export const QUIZ_COOK_YES =
  'Cook County organizations can also look at the federal Urban Area track alongside the state program. Check the Illinois Emergency Management Agency for current dates, and prepare for both.';
export const QUIZ_COOK_NO =
  'Organizations outside Cook County can also look at the federal State track alongside the state program. Check the Illinois Emergency Management Agency for current dates, and prepare for both.';

export const FUNDING_ITEMS = [
  'Security equipment on property you own or lease, chosen from the state approved equipment list',
  'Contracted security personnel',
  'Training in active shooter response, evacuation, and security for employees',
  'Up to $150,000 per site, and up to three sites, for a maximum of $450,000',
];

export const TIMELINE_STEPS = [
  { when: 'Now to February', what: 'Get registered and book your assessment' },
  { when: 'March (expected)', what: 'The state posts the application' },
  { when: 'April to June', what: 'Complete your assessment and build your project list' },
  { when: 'July', what: 'Assemble and review your packet' },
  { when: 'Summer deadline (August 1 in 2025)', what: 'Submit' },
];

export const TIMELINE_FOOTNOTE =
  'Dates are expected, based on the last cycle. We will update this page when the state publishes the 2027 notice.';

export const PACKET_ITEMS = [
  'The application, with equipment numbers',
  'A vulnerability assessment',
  'Mission statement on letterhead',
  'Contact information form',
  'IRS W-9',
  'Tax-exempt statement',
];

export const HELP_ITEMS = [
  'Talk through your site and your risks',
  'Review your packet before you submit',
  'Help you match planned security upgrades to the approved equipment list',
  'Point you to the right assessment path for your site',
];

export const DONATED_TIME_COPY =
  'Victa donates this planning time to nonprofits as part of our commitment to protecting the people who serve our communities.';

export const SIGNUP_CONFIRMATION =
  'Thank you. Your checklist is on its way. We will email you when the 2027 application opens.';

export const FOOTER_NOTE =
  'Victa Security Solutions is not affiliated with the Illinois Emergency Management Agency or Office of Homeland Security. This page is a preparation guide, not legal advice or grant writing. Always confirm requirements and dates in the current official notice.';

export const ORG_TYPE_OPTIONS = ['House of worship', 'School', 'Community center', 'Other'];
export const SITE_COUNT_OPTIONS = ['1', '2', '3'];

export const SIGNUP_FIELDS = [
  { id: 'firstName', label: 'First name', type: 'text', required: true, placeholder: 'First name' },
  { id: 'lastName', label: 'Last name', type: 'text', required: true, placeholder: 'Last name' },
  { id: 'organization', label: 'Organization', type: 'text', required: true, placeholder: 'Your organization' },
  { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'your@email.com' },
  { id: 'role', label: 'Your role', type: 'text', required: false, placeholder: 'e.g. Executive Director, Facilities Chair' },
  { id: 'county', label: 'County', type: 'text', required: true, placeholder: 'e.g. Cook' },
  { id: 'orgType', label: 'Type of organization', type: 'select', required: true, options: ORG_TYPE_OPTIONS },
  { id: 'siteCount', label: 'Number of sites', type: 'select', required: true, options: SITE_COUNT_OPTIONS },
  { id: 'notify', label: 'Updates', type: 'checkbox', required: false, options: [NOTIFY_OPTION] },
];

import {
  SAM_REGISTRATION,
  VICTA_CONTACT,
  formatPhysicalAddress,
} from '../data/samRegistration';

export const SITE_ORIGIN = 'https://www.victasecuritysolutions.com';

const HOME_DESCRIPTION =
  'Victa Security Solutions LLC: assessment-first physical security consulting for schools, companies, and municipalities. Official Clear-Armor and TruArmor ambassador in the Chicago area.';

/** Paths pre-rendered at build time (no trailing slash). */
export const PRERENDER_PATHS = [
  '/',
  '/clear-armor',
  '/truarmor',
  '/government',
  '/government/capabilities',
  '/discovery',
];

export function canonicalUrl(pathname) {
  if (pathname === '/') {
    return `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}${pathname}`;
}

const sharedOrgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SAM_REGISTRATION.legalName,
  url: SITE_ORIGIN,
  email: VICTA_CONTACT.email,
  logo: `${SITE_ORIGIN}/images/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SAM_REGISTRATION.physicalAddress.street,
    addressLocality: SAM_REGISTRATION.physicalAddress.city,
    addressRegion: SAM_REGISTRATION.physicalAddress.state,
    postalCode: SAM_REGISTRATION.physicalAddress.zip,
    addressCountry: 'US',
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SAM_REGISTRATION.legalName,
  url: SITE_ORIGIN,
  email: VICTA_CONTACT.email,
  telephone: VICTA_CONTACT.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SAM_REGISTRATION.physicalAddress.street,
    addressLocality: SAM_REGISTRATION.physicalAddress.city,
    addressRegion: SAM_REGISTRATION.physicalAddress.state,
    postalCode: SAM_REGISTRATION.physicalAddress.zip,
    addressCountry: 'US',
  },
  areaServed: SAM_REGISTRATION.serviceArea,
  description:
    'Strategic, assessment-first physical security consulting and threat mitigation for schools, companies, and municipalities.',
};

/** @type {Record<string, { title: string; description: string; jsonLd?: object | object[] }>} */
export const ROUTE_SEO = {
  '/': {
    title: 'Victa Security Solutions | Strategic Physical Security Consulting',
    description: HOME_DESCRIPTION,
    jsonLd: [sharedOrgJsonLd, localBusinessJsonLd],
  },
  '/clear-armor': {
    title: 'Clear-Armor Security Laminates | Victa Security Solutions',
    description:
      'Official Clear-Armor ambassador Diana Cervantes helps Chicago-area schools, businesses, and municipalities assess and install SL-15, SL-31, and bullet-resistant glass laminates from Clear-Armor LLC.',
    jsonLd: sharedOrgJsonLd,
  },
  '/truarmor': {
    title: 'TruArmor Vehicle Armor | Victa Security Solutions',
    description:
      'Official Clear-Armor ambassador Diana Cervantes connects Chicago-area clients with TruArmor, the transferable, ultra-light vehicle armor from Clear-Armor LLC.',
    jsonLd: sharedOrgJsonLd,
  },
  '/government': {
    title: 'Government Contracting | Victa Security Solutions',
    description:
      'Victa Security Solutions LLC: SAM.gov All Awards registration through Nov 2, 2027. UEI GWNWAAESCLE6, CAGE 277J8. Woman-owned business (working toward certification). Clear-Armor Ambassador and specialty subcontractor in Illinois, Indiana, and Wisconsin.',
    jsonLd: sharedOrgJsonLd,
  },
  '/government/capabilities': {
    title: 'Capabilities Statement | Victa Security Solutions',
    description:
      'Digital capabilities statement for Victa Security Solutions LLC. UEI GWNWAAESCLE6, CAGE 277J8. Clear-Armor Ambassador and specialty subcontractor serving Illinois, Indiana, and Wisconsin.',
    jsonLd: sharedOrgJsonLd,
  },
  '/discovery': {
    title: 'Client Discovery Intake | Victa Security Solutions',
    description:
      'Private client discovery intake for Victa Security Solutions LLC. Scheduling links route here for tailored security assessment questions.',
    jsonLd: sharedOrgJsonLd,
  },
};

export function seoForPath(pathname) {
  const config = ROUTE_SEO[pathname];
  if (!config) {
    return {
      title: 'Page Not Found | Victa Security Solutions',
      description: HOME_DESCRIPTION,
      canonical: canonicalUrl(pathname),
      jsonLd: sharedOrgJsonLd,
    };
  }
  return {
    ...config,
    canonical: canonicalUrl(pathname),
  };
}

export function formatSiteAddressLine() {
  return formatPhysicalAddress();
}
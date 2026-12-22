import { SAM_REGISTRATION, VICTA_CONTACT } from '../data/samRegistration';
import { SITE_ORIGIN } from './site';

export const sharedOrgJsonLd = {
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

export const localBusinessJsonLd = {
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
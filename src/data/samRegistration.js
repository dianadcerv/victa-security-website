/** SAM.gov and capabilities statement facts: single source for /government and /government/capabilities. */

export const SAM_REGISTRATION = {
  legalName: 'Victa Security Solutions LLC',
  legalNameUpper: 'VICTA SECURITY SOLUTIONS LLC',
  uei: 'GWNWAAESCLE6',
  cageCode: '277J8',
  samStatus: 'All Awards, active through Nov 2, 2027',
  ownership: 'Woman-owned business (working toward certification)',
  serviceArea: 'Illinois, Indiana, and Wisconsin',
  physicalAddress: {
    street: '2442 W Fletcher St',
    city: 'Chicago',
    state: 'IL',
    zip: '60618',
  },
  locationTagline: 'Chicago, Illinois',
  roles: ['Specialty subcontractor', 'Clear-Armor Ambassador'],
};

export const VICTA_CONTACT = {
  name: 'Diana Cervantes',
  title: 'Founder',
  email: 'diana@victasecuritysolutions.com',
  phone: '312-450-0314',
  phoneTel: '3124500314',
  website: 'www.victasecuritysolutions.com',
  websiteUrl: 'https://www.victasecuritysolutions.com',
};

/** Detailed procurement portal registrations (sidebar + government section). */
export const PROCUREMENT_PORTALS = [
  {
    id: 'sam',
    title: 'SAM.gov (Federal, All Awards)',
    lines: [
      'Active through Nov 2, 2027',
      'UEI GWNWAAESCLE6 · CAGE 277J8',
      'Disaster Response Registry',
    ],
  },
  {
    id: 'nita-rta',
    title: 'NITA / RTA Chicago Supplier Portal',
    lines: [
      'Registered vendor · rtachicago.org/supplierportal',
      'Northern Illinois Transit Authority / Regional Transportation Authority',
    ],
    note:
      'This registration is with the NITA / RTA supplier portal only. CTA, Metra, and Pace use separate procurement portals.',
  },
  {
    id: 'illinois',
    title: 'Illinois BidBuy / Illinois Procurement Gateway (IPG)',
    lines: ['State of Illinois procurement registration (NIGP codes)'],
  },
];

/** One-line summary for compact copy elsewhere on the site. */
export const REGISTRATIONS = PROCUREMENT_PORTALS.map((portal) => portal.title);

export const AFFILIATIONS =
  'President, North American Association of Sales Engineers (NAASE) · ASIS International, Chicago Chapter';

/** NAICS codes registered in SAM.gov. primary: true marks the primary code. */
export const NAICS_CODES = [
  { code: '238150', title: 'Glass and Glazing Contractors', primary: true },
  { code: '238390', title: 'Other Building Finishing Contractors' },
  { code: '444180', title: 'Other Building Material Dealers' },
  { code: '541618', title: 'Other Management Consulting Services' },
  { code: '541690', title: 'Other Scientific and Technical Consulting Services' },
  { code: '561621', title: 'Security Systems Services (Except Locksmiths)' },
  { code: '811122', title: 'Automotive Glass Replacement Shops' },
];

/** Product Service Codes (PSC) registered in SAM.gov. */
export const PRODUCT_SERVICE_CODES = [
  { code: '5680', title: 'Miscellaneous Construction Materials', primary: true },
  { code: 'R499', title: 'Support: Professional: Other' },
  { code: 'R707', title: 'Support: Management: Contract/Procurement/Acquisition Support' },
  { code: 'S216', title: 'Housekeeping: Facilities Operations Support' },
];

/** NIGP class-item codes for state, local, and schools procurement. */
export const NIGP_CODES = [
  { code: '914-47', title: 'Glass and Glazing', primary: true },
  { code: '910-30', title: 'Glass Replacement, Maintenance and Repair Services' },
  { code: '910-62', title: 'Protection of Building, Weather or Vandalism' },
  { code: '962-46', title: 'Installation and Removal Services (NOC)' },
  { code: '257-79', title: 'Security Enhancement Equipment, Physical' },
  { code: '440-05', title: 'Glass, Bullet Resistant' },
  { code: '440-63', title: 'Glass, Safety, Laminated' },
  { code: '918-93', title: 'Security and Safety Consulting' },
];

export const CAPABILITIES_TAGLINE = 'Harden the glass you already have, without a full window replacement.';

export const CAPABILITIES_NARRATIVE = {
  problem:
    'Broken glass, a break-in, or a smash-and-grab can shut a facility down and drive up replacement costs. Public-agency facilities and the contractors bidding their work need a way to harden public-facing glass without tearing out the windows.',
  howWeHelp:
    'Victa is a small Chicago firm and a Clear-Armor Ambassador. We work as a specialty subcontractor to general contractors, and directly with facility and procurement staff. We apply Clear-Armor security laminate to existing glass so the pane holds together after impact and can delay smash-and-grab and forced entry.',
};

export const CAPABILITIES_WHAT_WE_DO = [
  {
    title: 'Retrofit laminate',
    body: 'Applied to the windows and doors already in place. No full glass replacement required.',
  },
  {
    title: 'Bid and facility support',
    body: 'A quote and product data a GC can put in a bid, or a walk-through for the facility team.',
  },
  {
    title: 'Security glazing assessments',
    body: 'We walk the openings with you and recommend the right Clear-Armor laminate for each one.',
  },
  {
    title: 'One local point of contact',
    body: 'From quote through install, with the manufacturer involved when the job needs it.',
  },
  {
    title: 'Education and support',
    body: 'TruTrauma life-safety and crisis training with tailored emergency response planning, and STOP THE BLEED® with certified Clear-Armor instructors. Plus vendor selection, RFP support, and ongoing advisory.',
    fullWidth: true,
  },
];

export const CAPABILITIES_AUDIENCES = [
  {
    title: 'Airports and transit',
    body: 'Public-facing glass at terminals, stations, and operating facilities, without taking the building offline for a full window replacement.',
  },
  {
    title: 'City and state facilities',
    body: 'Plants, offices, courthouses, and public venues that need existing glass hardened against smash-and-grab and forced entry.',
  },
  {
    title: 'General contractors',
    body: 'A local specialty-sub quote, product data, and install coordination for film or glazing lines already in the bid package.',
    accent: true,
  },
];

export const VICTA_READINESS_INTRO =
  'TruTrauma readiness and on-site preparedness training are Clear-Armor offerings. Victa Security Solutions coordinates these programs with communities and organizations alongside glazing assessments and install support.';

/** Victa coordinates Clear-Armor readiness offerings (kit and training imagery). */
export const VICTA_READINESS_PHOTOS = [
  {
    src: '/images/trutrauma-kit.jpg',
    alt: 'TRU Trauma SOS emergency bleeding-control kit in sealed packaging',
    caption: 'TRU Trauma emergency bleeding-control kit.',
  },
  {
    src: '/images/trutrauma-training.jpg',
    alt: 'On-site security and preparedness training with instructor and participants',
    caption: 'On-site security and preparedness training.',
  },
];

/** Clear-Armor laminate performance imagery only. */
export const CLEAR_ARMOR_IN_USE_PHOTOS = [
  {
    src: '/images/clear-armor-product-test.jpg',
    alt: 'Clear-Armor security laminate on glass showing multiple impact marks with the pane held intact',
    caption: 'Clear-Armor security laminate holding intact after impact testing.',
  },
  {
    src: '/images/clear-armor-installation-method.jpg',
    alt: 'Technician applying a Clear-Armor installation strip along the edge of a window',
    caption: 'Clear-Armor window-edge installation method.',
  },
  {
    src: '/images/clear-armor-facility-install.jpg',
    alt: 'Clear-Armor crew installing security laminate on commercial lobby glass doors',
    caption: 'Clear-Armor commercial facility entrance installation.',
  },
];

export const TRANSIT_SHELTER_GLASS = {
  src: '/images/transit-shelter-shattered-glass.jpg',
  alt: 'Shattered tempered glass on a public transit shelter panel in Chicago',
  caption:
    "Photo by Victa Security Solutions: a shattered transit shelter panel in Chicago (not a Victa or Clear-Armor installation).",
  lead:
    'Public transit and municipal agencies face the same glass risk at shelters, stations, and street-level enclosures: standard tempered glass can shatter completely on impact, leaving hazards on sidewalks and platforms and driving repeat replacement costs.',
  contrast:
    'Clear-Armor security laminate is applied to existing glass so the pane holds together after impact, which can reduce debris and buy time for repairs without a full window replacement.',
};

export const MANUFACTURER_PAST_PERFORMANCE = {
  sectionTitle: 'Manufacturer past performance: Clear-Armor projects',
  intro: 'Work performed and referenced directly by Clear-Armor.',
  projects: [
    {
      name: 'Will County Regional Office of Education, IL',
      year: '2025',
      description:
        "Reinforced the glass in the windows and doors of one entrance at each of the county's 21 high school buildings.",
    },
    {
      name: 'City of Boulder Police Department, CO',
      description: 'Security laminate on headquarters windows and partitions.',
    },
  ],
  confidentialityNote:
    "Additional past performance references are available upon request. We keep a strict confidentiality policy for our clients' benefit.",
};

/** Clear-Armor manufacturer testing and standards (published by Clear-Armor). */
export const CLEAR_ARMOR_TESTING = {
  sectionTitle: 'Clear-Armor testing & standards',
  attributionNote:
    'Manufacturer testing and standards published by Clear-Armor, as of 2026. Testing documents available upon request.',
  items: [
    'ANSI Z97.1: Glazing Materials',
    'ASTM E84: Burn Resistance by Intertek Testing Lab',
    'ASTM F1233: Combined Ballistic / Physical Attack',
    'ASTM F3561: Forced Entry Impact Resistant',
    'BMAG Level 1: Blast Mitigation',
    'CPSC 16 CFR: Architectural Glazing',
    'GSA Level 1 & 2: Blast Resistance',
    'Hospital Safety Compliance',
    'Hurricane Testing Standards',
    'Limited Lifetime Warranty',
    'Third-Party Impact: EM356P4A',
    'UL / ULC 752: Bullet Resistance, third-party tested',
    'ULC S332-93: Canadian Burglar Resist / Bullet Resistance',
  ],
};

export const CLEAR_ARMOR_HIGHLIGHTS = [
  {
    title: 'Retrofit, not replace',
    body: 'Clear-Armor laminate goes on existing glass and holds the pane together after impact.',
  },
  {
    title: 'Fast site assessments',
    body: 'We walk the openings with you and recommend the right laminate for each one.',
  },
  {
    title: 'Manufacturer warranty',
    body: "Clear-Armor limited lifetime warranty. Full terms are on the manufacturer's warranty page.",
  },
  {
    title: 'Illinois manufacturer',
    body: 'Representing Clear-Armor, a Grayslake, Illinois manufacturer.',
  },
];

export const CLEAR_ARMOR_PRODUCTS_NOTE =
  "SL-15 (15 mil) · SL-31 (31 mil) · BR bullet-resistant laminate (not bulletproof; Clear-Armor's product ratings depend on the glass and configuration). clear-armor.com.";

export const CAPABILITIES_FOOTER_CTA = "Let's look at the glass you already have";

/** Set to true and add public/capability-statement.pdf to show capability statement PDF download. */
export const SHOW_CAPABILITY_STATEMENT_SECTION = false;
export const CAPABILITY_STATEMENT_PATH = '/capability-statement.pdf';

export const CONTRACTING_EMAIL = VICTA_CONTACT.email;

export const PROCUREMENT_IDENTIFIER_CLIPBOARD = `UEI: ${SAM_REGISTRATION.uei} · CAGE: ${SAM_REGISTRATION.cageCode}`;

export function formatPhysicalAddress(addr = SAM_REGISTRATION.physicalAddress) {
  return `${addr.street}, ${addr.city}, ${addr.state} ${addr.zip}`;
}
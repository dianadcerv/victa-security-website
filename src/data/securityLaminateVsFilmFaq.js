/** FAQ copy and FAQPage JSON-LD for /security-laminate-vs-security-film */

export const SECURITY_LAMINATE_VS_FILM_FAQ = [
  {
    question: 'What is security laminate, and how is it different from security window film?',
    answer:
      "Security laminate is a thick, optically clear protective layer applied to existing glass. Clear-Armor's SL-15 is 15 mil and SL-31 is 31 mil. Security window film is a thinner polyester film, commonly 8 to 14 mil for commercial security use, applied the same way. Both are retrofits that hold broken glass together to delay entry, with Clear-Armor publishing a 420 psi break strength for SL-15 and 1,100 psi for SL-31.",
  },
  {
    question: 'Security laminate vs security window film: which holds up better against forced entry?',
    answer:
      "There's no single public test ranking every film against every laminate, so compare the exact products you're quoted. Check published thickness, break strength, cited standards (Clear-Armor lists ASTM F3561 and ASTM F1233 on its SL-31 spec sheet), and how the product is installed on your glass and frame. No film or laminate guarantees no one gets in; the goal is to delay entry long enough to respond.",
  },
  {
    question: 'Is security laminate the same as laminated glass?',
    answer:
      'No. Laminated glass is a new pane made with an interlayer, so it replaces the glass you have. Applied security laminate, like Clear-Armor SL-15 or SL-31, goes onto existing windows, doors, and sidelites without replacing the glass.',
  },
  {
    question: 'Does security film or security laminate stop bullets?',
    answer:
      "Standard security film and forced-entry laminates don't make ordinary glass bulletproof. Bullet resistance depends on the glass and full assembly. Clear-Armor cites Intertek testing of its BR laminate under NIJ Standard 0108.01 Type II-A (9mm on 1/4-inch glass) and Element U.S. Space & Defense testing under UL 752 Level 3 conditions (.44 Magnum on 1/2-inch glass). See https://www.victasecuritysolutions.com/clear-armor for details.",
  },
  {
    question: 'Who can assess my glass in Chicago or Illinois?',
    answer:
      'I assess storefronts, schools, houses of worship, offices, and public buildings through Victa Security Solutions LLC in Chicago, IL, serving Illinois, Indiana, and Wisconsin. As an official Clear-Armor Ambassador, I walk your openings first so you know what fits your glass before committing to a quote.',
  },
  {
    question: 'Can security laminate go on existing tempered glass?',
    answer:
      "Yes. Clear-Armor's security laminate can be effectively applied to existing tempered glass. Annealed glass is preferred when possible because it breaks into larger sections that help absorb impact, so during an assessment I look at the glass type on each opening and walk you through what to expect.",
  },
];

export function buildSecurityLaminateVsFilmFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SECURITY_LAMINATE_VS_FILM_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
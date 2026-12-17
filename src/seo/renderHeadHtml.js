import { seoForPath } from './publicRoutes';

const DEFAULT_OG_IMAGE = 'https://www.victasecuritysolutions.com/images/logo.png';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
}

/**
 * Serialize head tags for static HTML injection (build-time prerender).
 * @param {string} pathname
 * @param {{ noIndex?: boolean }} [options]
 */
export function renderHeadHtml(pathname, options = {}) {
  const seo = seoForPath(pathname);
  const { title, description, canonical, jsonLd } = seo;
  const noIndex = options.noIndex || false;

  const jsonLdBlocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}"/>`,
    `<link rel="canonical" href="${escapeHtml(canonical)}"/>`,
    `<meta property="og:title" content="${escapeHtml(title)}"/>`,
    `<meta property="og:description" content="${escapeHtml(description)}"/>`,
    `<meta property="og:url" content="${escapeHtml(canonical)}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Victa Security Solutions LLC"/>`,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}"/>`,
    `<meta name="twitter:card" content="summary"/>`,
    `<meta name="twitter:title" content="${escapeHtml(title)}"/>`,
    `<meta name="twitter:description" content="${escapeHtml(description)}"/>`,
  ];

  if (noIndex) {
    lines.push('<meta name="robots" content="noindex, nofollow"/>');
  }

  jsonLdBlocks.forEach((block) => {
    lines.push(`<script type="application/ld+json">${JSON.stringify(block)}</script>`);
  });

  return lines.join('\n    ');
}
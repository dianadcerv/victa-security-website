import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_ORIGIN } from '../seo/publicRoutes';

const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/logo.png`;

/**
 * @param {{
 *   title: string;
 *   description: string;
 *   canonical?: string;
 *   noIndex?: boolean;
 *   jsonLd?: object | object[];
 * }} props
 */
export default function Seo({ title, description, canonical, noIndex = false, jsonLd }) {
  const canonicalUrl = canonical || SITE_ORIGIN;
  const jsonLdBlocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Victa Security Solutions LLC" />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
      {jsonLdBlocks.map((block, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}
import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from './Seo';
import { seoForPath } from '../seo/publicRoutes';

/**
 * Applies route SEO from central config. Pages may pass title/description overrides
 * so copy stays co-located on the page while prerender uses the same fields.
 */
export default function PageMeta({ title, description, noIndex = false, jsonLd }) {
  const { pathname } = useLocation();
  const defaults = useMemo(() => seoForPath(pathname), [pathname]);

  if (process.env.REACT_APP_PRERENDER_BODY === '1') {
    return null;
  }

  return (
    <Seo
      title={title || defaults.title}
      description={description || defaults.description}
      canonical={defaults.canonical}
      noIndex={noIndex}
      jsonLd={jsonLd || defaults.jsonLd}
    />
  );
}
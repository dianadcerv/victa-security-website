import React from 'react';
import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom/server';
import AppRoutes from './AppRoutes';

/**
 * @param {string} url - Path + query for StaticRouter (e.g. "/clear-armor")
 * @returns {{ appHtml: string, headHtml: string }}
 */
export function renderUrl(url) {
  const helmetContext = {};

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  const headHtml =
    helmet &&
    [helmet.title, helmet.meta, helmet.link, helmet.script]
      .filter(Boolean)
      .map((chunk) => chunk.toString())
      .join('');

  return { appHtml, headHtml: headHtml || '' };
}
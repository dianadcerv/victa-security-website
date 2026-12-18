/**
 * Post-build static HTML generation for public marketing routes.
 * Runs in Node with Babel transpilation (no headless browser).
 */
const fs = require('fs');
const path = require('path');

require('@babel/register')({
  extensions: ['.js', '.jsx'],
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'classic' }],
  ],
  ignore: [/node_modules/],
});

require.extensions['.css'] = () => undefined;

process.env.REACT_APP_PRERENDER_BODY = '1';

const { PRERENDER_PATHS } = require('../src/seo/publicRoutes');
const { renderHeadHtml, renderIntakeShellHeadHtml } = require('../src/seo/renderHeadHtml');
const { renderUrl } = require('../src/prerenderApp');

const BUILD_DIR = path.join(__dirname, '..', 'build');
const TEMPLATE_PATH = path.join(BUILD_DIR, 'index.html');

function outputPathForRoute(routePath) {
  if (routePath === '/') {
    return path.join(BUILD_DIR, 'index.html');
  }
  return path.join(BUILD_DIR, routePath.slice(1), 'index.html');
}

function injectPrerenderedHtml(template, { appHtml, headHtml }) {
  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    ''
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    ''
  );

  html = html.replace('</head>', `  ${headHtml}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    console.error('scripts/prerender.js: build/index.html not found. Run react-scripts build first.');
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

  const spaShellHtml = injectPrerenderedHtml(template, {
    appHtml: '',
    headHtml: renderIntakeShellHeadHtml(),
  });
  fs.writeFileSync(path.join(BUILD_DIR, 'spa-shell.html'), spaShellHtml, 'utf8');
  console.log('Wrote spa-shell.html for client-only routes (/intake/*)');

  PRERENDER_PATHS.forEach((routePath) => {
    const { appHtml } = renderUrl(routePath);
    const headHtml = renderHeadHtml(routePath);
    if (!appHtml || appHtml.length < 200) {
      console.warn(`Warning: short prerender output for ${routePath} (${appHtml.length} chars)`);
    }

    const html = injectPrerenderedHtml(template, { appHtml, headHtml });
    const outPath = outputPathForRoute(routePath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    console.log(`Prerendered ${routePath} -> ${path.relative(BUILD_DIR, outPath)}`);
  });
}

main();
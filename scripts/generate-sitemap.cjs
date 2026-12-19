const fs = require('fs');
const path = require('path');
const config = require('../app/config.json');
const { portfolioProjects } = require('../app/data/project-content.js');

const SITE_URL = config.url;

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/hermes-companion/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/uses', priority: '0.5', changefreq: 'monthly' },
];

// Slugs intentionally excluded from the public sitemap.
const SITEMAP_EXCLUDED_SLUGS = new Set();

const localizeRoute = route => ({
  ...route,
  path: route.path === '/' ? '/zh' : `/zh${route.path}`,
});

const projectRoutes = portfolioProjects
  .map(project => project.slug)
  .sort()
  .filter(slug => !SITEMAP_EXCLUDED_SLUGS.has(slug))
  .map(slug => ({
    path: `/projects/${slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

const localizedStaticRoutes = staticRoutes.map(localizeRoute);
const localizedProjectRoutes = projectRoutes.map(localizeRoute);

const allRoutes = [
  ...staticRoutes,
  ...localizedStaticRoutes,
  ...projectRoutes,
  ...localizedProjectRoutes,
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    ({ path, priority, changefreq }) =>
      `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.resolve(__dirname, '../public/sitemap.xml'), xml);
console.info(`Generated sitemap with ${allRoutes.length} URLs`);

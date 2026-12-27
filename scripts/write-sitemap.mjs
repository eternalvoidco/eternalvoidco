import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const routes = JSON.parse(readFileSync(join(root, 'seo-review', 'routes.json'), 'utf8'));
const extra = [
    '/',
    '/fragrance',
    '/for-artists',
    '/seo-hub.html',
    '/eternal-void.html',
    '/luxury-streetwear-guide.html',
    '/designer-aesthetic-guide.html',
    '/oversized-tee-fit-guide.html',
    '/monochrome-streetwear-guide.html',
    '/links',
    '/legal-notice.html',
    '/privacy-policy.html'
];
const urls = [...extra, ...routes];
const lastmod = '2026-12-27';
const body = urls.map((path) => `  <url>\n    <loc>https://eternalvoid.co${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`).join('\n');
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
console.log(urls.length);

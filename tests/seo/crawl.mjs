import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = process.env.SEO_ORIGIN || 'http://127.0.0.1:4177';
const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..');
const localRoutes = JSON.parse(readFileSync(join(root, 'seo-review', 'routes.json'), 'utf8'));
const paths = ['/', '/robots.txt', '/sitemap.xml', ...localRoutes];
const failures = [];

function assert(cond, message) {
    if (!cond) failures.push(message);
}

for (const path of paths) {
    const response = await fetch(origin + path, {
        redirect: 'manual',
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' }
    });
    assert(response.status === 200, path + ' status ' + response.status);
    const body = await response.text();
    if (path === '/robots.txt') {
        assert(body.includes('Sitemap: https://eternalvoid.co/sitemap.xml'), 'robots missing sitemap');
        assert(body.includes('Disallow: /seo-review/'), 'robots missing seo-review disallow');
        continue;
    }
    if (path === '/sitemap.xml') {
        for (const route of localRoutes) {
            assert(body.includes('https://eternalvoid.co' + route), 'live sitemap missing ' + route);
        }
        continue;
    }
    if (path === '/') {
        assert(body.includes('<title>ETERNAL VOID | Luxury Designer Clothing</title>'), 'homepage title');
        assert(body.includes('Eternal Void shapes a new vision of luxury at the intersection of darkness and elegance. Limited production, heavyweight fabrics, and signature embroidery.'), 'homepage description');
        continue;
    }
    assert(body.includes('<link rel="canonical" href="https://eternalvoid.co' + path + '"'), path + ' canonical');
    assert(body.includes('hreflang="x-default"'), path + ' hreflang');
    assert(body.includes('application/ld+json'), path + ' jsonld');
    assert(body.includes('<h1>'), path + ' h1');
    assert(!/noindex/i.test(body), path + ' noindex');
}

if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
}
console.log('crawl passed', paths.length, origin);

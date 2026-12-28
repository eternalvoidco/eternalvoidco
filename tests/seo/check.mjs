import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..', '..');
const failures = [];

function read(rel) {
    return readFileSync(join(root, rel), 'utf8');
}
function assert(cond, message) {
    if (!cond) failures.push(message);
}

const home = read('index.html');
assert(home.includes('<title>ETERNAL VOID | Luxury Designer Clothing</title>'), 'homepage title changed');
assert(home.includes('Eternal Void shapes a new vision of luxury at the intersection of darkness and elegance. Limited production, heavyweight fabrics, and signature embroidery.'), 'homepage description changed');
assert((home.match(/<title>/g) || []).length === 1, 'homepage title duplicated');
assert(home.includes('href="/#shop"'), 'homepage collection does not return to the boutique');
assert(!home.includes('href="/shop" data-i18n="navCollection"'), 'homepage collection still leaves the boutique');
assert(!home.includes('class="collection-fragrance-trigger">Size'), 'redundant size control remains in the collection header');
assert(home.includes('.product-name a'), 'product name links are unstyled');

const routes = JSON.parse(read('seo-review/routes.json'));
const sitemap = read('sitemap.xml');
for (const route of routes) {
    assert(sitemap.includes('https://eternalvoid.co' + route), 'sitemap missing ' + route);
    const file = route === '/shop' ? 'collection/index.html'
        : route.startsWith('/shop/') ? 'collection/' + route.slice(6) + '/index.html'
        : route.startsWith('/fr/shop/') ? 'fr/collection/' + route.slice(9) + '/index.html'
        : route === '/fr/shop' ? 'fr/collection/index.html'
        : route.startsWith('/it/shop/') ? 'it/collection/' + route.slice(9) + '/index.html'
        : route === '/it/shop' ? 'it/collection/index.html'
        : route.startsWith('/de/shop/') ? 'de/collection/' + route.slice(9) + '/index.html'
        : route === '/de/shop' ? 'de/collection/index.html'
        : route.slice(1) + '/index.html';
    assert(existsSync(join(root, file)), 'missing file for ' + route + ' at ' + file);
    if (!existsSync(join(root, file))) continue;
    const html = read(file);
    assert(html.includes('<link rel="canonical"'), route + ' missing canonical');
    assert(html.includes('hreflang="x-default"'), route + ' missing x-default');
    assert(html.includes('<h1>'), route + ' missing h1');
    assert(!/Made in Italy|made in Italy/i.test(html), route + ' claims Italian manufacture');
    assert(!/noindex/i.test(html), route + ' is noindex');
    assert(html.includes('application/ld+json'), route + ' missing JSON-LD');
}

const insigne = read('collection/insigne-ivoire/index.html');
assert(!insigne.includes('58 cm'), 'regular-fit page used oversized chart');
assert(insigne.includes('regular-fit cut is not published'), 'insigne page missing withheld measurement note');
assert(insigne.includes('OutOfStock'), 'insigne schema does not reflect closed sales');

const sales = read('api/_sales.js');
assert(sales.includes('COMMERCE_HELD = true'), 'commerce hold was lifted');

if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
}
console.log('seo checks passed', routes.length);

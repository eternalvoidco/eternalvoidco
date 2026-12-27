import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const port = Number(process.env.PORT || 4177);

const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
};

function rewrite(pathname) {
    if (pathname === '/shop') return '/collection/index.html';
    if (pathname.startsWith('/shop/')) return '/collection/' + pathname.slice(6) + '/index.html';
    for (const lang of ['fr', 'it', 'de']) {
        if (pathname === '/' + lang + '/shop') return '/' + lang + '/collection/index.html';
        if (pathname.startsWith('/' + lang + '/shop/')) {
            return '/' + lang + '/collection/' + pathname.slice(lang.length + 7) + '/index.html';
        }
    }
    if (pathname === '/collection') return '/shop';
    if (pathname.startsWith('/collection/')) return '/shop/' + pathname.slice(12);
    return pathname;
}

function resolveFile(pathname) {
    const clean = decodeURIComponent(pathname.split('?')[0]);
    const mapped = rewrite(clean);
    if (mapped === '/shop' || mapped.startsWith('/shop/')) return resolveFile(mapped);
    const relative = mapped === '/' ? '/index.html' : mapped;
    const candidates = [relative];
    if (!extname(relative)) {
        candidates.push(relative.replace(/\/$/, '') + '/index.html');
        candidates.push(relative.replace(/\/$/, '') + '.html');
    }
    for (const candidate of candidates) {
        const file = normalize(join(root, candidate));
        if (!file.startsWith(root)) continue;
        if (existsSync(file) && statSync(file).isFile()) return file;
    }
    return null;
}

createServer((req, res) => {
    const file = resolveFile(req.url || '/');
    if (!file) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
    }
    const type = types[extname(file)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type });
    res.end(readFileSync(file));
}).listen(port, '127.0.0.1', () => {
    console.log('seo preview http://127.0.0.1:' + port);
});

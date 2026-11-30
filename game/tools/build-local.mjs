// Builds play.html: the same game as index.html, but loading Three.js from ./vendor
// so it runs offline from your own computer. Run: node tools/build-local.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('..', import.meta.url);
let html = readFileSync(new URL('index.html', here), 'utf8');
html = html.replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js', './vendor/three/build/three.module.js')
           .replace('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/', './vendor/three/examples/jsm/');
if (html.includes('cdn.jsdelivr.net')) throw new Error('A CDN link was not rewritten');
const page = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n${html}\n</body>\n</html>\n`;
writeFileSync(new URL('play.html', here), page);
console.log('Wrote play.html (' + Math.round(page.length / 1024) + ' KB)');

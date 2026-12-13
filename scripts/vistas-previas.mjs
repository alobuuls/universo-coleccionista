// Se ejecuta solo después de `npm run build`. Crea una página por producto con los
// metadatos que leen WhatsApp y Facebook (ellos no ejecutan JavaScript).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spreadPhotos } from '../src/app/core/duplicate-photos.ts';

const OUT = 'dist/vitrina/browser';
const config = JSON.parse(readFileSync('sitio.config.json', 'utf8'));
const site = (process.env.SITE_URL || config.url || '').replace(/\/*$/, '/');

// /admin abre aunque el hosting no redirija las rutas.
mkdirSync(join(OUT, 'admin'), { recursive: true });
copyFileSync(join(OUT, 'index.html'), join(OUT, 'admin', 'index.html'));

if (!/^https?:\/\/./.test(site)) {
  console.warn('\n⚠ Sin vistas previas: pon la dirección de tu tienda en sitio.config.json y vuelve a compilar.\n');
  process.exit(0);
}

const template = readFileSync(join(OUT, 'index.html'), 'utf8');
const products = JSON.parse(readFileSync(join(OUT, 'data/db.json'), 'utf8'));
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

let total = 0;
const used = new Set();
const sorted = [...products].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
// Mismo orden, ids y fotos que usa la tienda (los ids repetidos reciben -2, -3…).
const prepared = spreadPhotos(
  sorted.map((p) => {
    let id = p.id;
    for (let n = 2; used.has(id); n++) id = `${p.id}-${n}`;
    used.add(id);
    const name = p.name.replace(/\s*\(\s*\)/g, '').trim();
    return { ...p, id, name, images: (p.images ?? []).filter(Boolean) };
  }),
);
for (const p of prepared) {
  const { id } = p;
  if (!/^[\w-]+$/.test(id)) continue;
  const discount = Math.min(Math.max(p.discount ?? 0, 0), 90);
  const price = Math.round(p.price * (1 - discount / 100));
  // Las redes no muestran SVG: en ese caso va la imagen de la tienda.
  const photo = (p.images ?? []).find((src) => src && !/\.svg($|\?)/i.test(src));
  const image = new URL(photo ?? 'img/compartir.png', site).href;
  const url = new URL(`producto/${id}`, site).href;
  const title = `${p.name} · Universo Coleccionista`;
  const description = `$${money.format(price)} en Universo Coleccionista`;

  const tags = [
    ['og:type', 'product'], ['og:site_name', 'Universo Coleccionista'], ['og:title', p.name],
    ['og:description', description], ['og:image', image], ['og:url', url],
  ].map(([key, value]) => `<meta property="${key}" content="${esc(value)}">`);
  tags.push('<meta name="twitter:card" content="summary_large_image">', `<meta name="description" content="${esc(description)}">`);

  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('</head>', () => `  ${tags.join('\n  ')}\n</head>`);
  mkdirSync(join(OUT, 'producto', id), { recursive: true });
  writeFileSync(join(OUT, 'producto', id, 'index.html'), html);
  total++;
}
console.log(`Vistas previas creadas: ${total}`);

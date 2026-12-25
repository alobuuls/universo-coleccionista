// Se ejecuta solo después de `npm run build`. Crea una página por producto con los
// metadatos que leen WhatsApp y Facebook (ellos no ejecutan JavaScript).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist/vitrina/browser';
const config = JSON.parse(readFileSync('sitio.config.json', 'utf8'));
const site = (process.env.SITE_URL || config.url || '').replace(/\/*$/, '/');

// Versión de esta compilación: la página la compara con version.json (siempre sin caché) y se
// recarga sola si hay una más nueva. GitHub Pages guarda index.html unos 10 minutos.
const build = Date.now().toString(36);
const indexPath = join(OUT, 'index.html');
writeFileSync(indexPath, readFileSync(indexPath, 'utf8').replace('<head>', `<head>\n  <meta name="build" content="${build}">`));
writeFileSync(join(OUT, 'version.json'), JSON.stringify({ v: build }));

// /admin abre aunque el hosting no redirija las rutas.
mkdirSync(join(OUT, 'admin'), { recursive: true });
copyFileSync(join(OUT, 'index.html'), join(OUT, 'admin', 'index.html'));
mkdirSync(join(OUT, 'favoritos'), { recursive: true });
copyFileSync(join(OUT, 'index.html'), join(OUT, 'favoritos', 'index.html'));
mkdirSync(join(OUT, 'carrito'), { recursive: true });
copyFileSync(join(OUT, 'index.html'), join(OUT, 'carrito', 'index.html'));
mkdirSync(join(OUT, 'sellos'), { recursive: true });
copyFileSync(join(OUT, 'index.html'), join(OUT, 'sellos', 'index.html'));
// GitHub Pages sirve 404.html en las rutas que no existen como archivo.
copyFileSync(join(OUT, 'index.html'), join(OUT, '404.html'));

if (!/^https?:\/\/./.test(site)) {
  console.warn('\n⚠ Sin vistas previas: pon la dirección de tu tienda en sitio.config.json y vuelve a compilar.\n');
  process.exit(0);
}

// Sin la descripción genérica: cada página recibe la suya.
const template = readFileSync(join(OUT, 'index.html'), 'utf8').replace(/\s*<meta name="(description|keywords)"[^>]*>/g, '');
const products = JSON.parse(readFileSync(join(OUT, 'data/db.json'), 'utf8'));
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const STORE = 'Universo Coleccionista';

/** Metadatos para buscadores, Facebook, WhatsApp y X (Twitter). */
function page({ title, heading, description, keywords, image, url, type, data }) {
  const property = [
    ['og:type', type], ['og:site_name', STORE], ['og:locale', 'es_CO'], ['og:title', heading],
    ['og:description', description], ['og:image', image], ['og:image:alt', heading], ['og:url', url],
  ];
  const named = [
    ['description', description], ['keywords', keywords.filter(Boolean).join(', ')], ['robots', 'index, follow'],
    ['twitter:card', 'summary_large_image'], ['twitter:title', heading], ['twitter:description', description], ['twitter:image', image],
  ];
  const tags = [
    ...property.map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`),
    ...named.map(([k, v]) => `<meta name="${k}" content="${esc(v)}">`),
    `<link rel="canonical" href="${esc(url)}">`,
    // "<" escapado para que un nombre no pueda cerrar la etiqueta.
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ];
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('</head>', () => `  ${tags.join('\n  ')}\n</head>`);
}

const used = new Set();
const sorted = [...products].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
// Mismos ids que usa la tienda (los repetidos reciben -2, -3…).
const prepared = sorted.map((p) => {
  let id = p.id;
  for (let n = 2; used.has(id); n++) id = `${p.id}-${n}`;
  used.add(id);
  // Sin lo que va entre paréntesis (misma regla que catalog.utils.ts).
  return { ...p, id, name: p.name.replace(/\s*\([^()]*\)?/g, '').replace(/\s+/g, ' ').trim() };
});
// Los registros iguales son un solo producto: comparten fotos y unidades.
const plain = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const key = (p) => `${plain(p.name).replace(/\bde /g, '')}|${p.price}|${p.sale ?? p.discount ?? 0}`;
const groups = new Map();
for (const p of prepared) groups.set(key(p), [...(groups.get(key(p)) ?? []), p]);

const urls = [site];
for (const p of prepared) {
  const { id } = p;
  if (!/^[\w-]+$/.test(id)) continue;
  const group = groups.get(key(p));
  const discount = Math.min(Math.max(p.sale ?? p.discount ?? 0, 0), 90);
  const price = Math.round(p.price * (1 - discount / 100));
  // Las redes no muestran SVG: en ese caso va la imagen de la tienda.
  const photo = group.flatMap((g) => g.images ?? []).find((src) => src && !/\.svg($|\?)/i.test(src));
  const image = new URL(photo ?? 'img/compartir.png', site).href;
  const url = new URL(`producto/${id}`, site).href;
  const description = `${p.name} por $${money.format(price)} en ${STORE}. ${[p.collection, p.category].filter(Boolean).join(', ')}.`;
  const html = page({
    title: `${p.name} · ${STORE}`,
    heading: p.name,
    description,
    keywords: [p.name, p.collection, p.category, 'coleccionables', 'Colombia', STORE],
    image,
    url,
    type: 'product',
    data: {
      '@context': 'https://schema.org', '@type': 'Product', name: p.name, image, description, category: p.category,
      offers: {
        '@type': 'Offer', price, priceCurrency: 'COP', url,
        availability: `https://schema.org/${group.some((g) => !g.sold) ? 'InStock' : 'SoldOut'}`,
      },
    },
  });
  mkdirSync(join(OUT, 'producto', id), { recursive: true });
  writeFileSync(join(OUT, 'producto', id, 'index.html'), html);
  if (p === group[0]) urls.push(url);
}

const home = 'Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.';
writeFileSync(
  join(OUT, 'index.html'),
  page({
    title: STORE,
    heading: STORE,
    description: home,
    keywords: ['coleccionables', 'llaveros', 'cajas sorpresa', 'Harry Potter', 'One Piece', 'Naruto', 'Disney', 'Sanrio', 'Miniso', 'Colombia'],
    image: new URL('img/compartir.png', site).href,
    url: site,
    type: 'website',
    data: { '@context': 'https://schema.org', '@type': 'Store', name: STORE, url: site, description: home },
  }),
);
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`,
);
console.log(`Vistas previas creadas: ${prepared.length} (y sitemap.xml)`);

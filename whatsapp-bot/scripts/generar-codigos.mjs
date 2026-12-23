// Genera códigos de descuento al azar y los prepara para cargarlos.
//   node scripts/generar-codigos.mjs --cantidad 100 --descuento 10
// Crea (en la carpeta "codigos-generados"):
//   codigos-sorteo.csv    -> los códigos reales, para repartirlos (NO lo subas a GitHub)
//   codigos-cargar.json   -> solo las huellas, es lo que se carga al bot
import { randomInt, createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const cantidad = Number(arg('cantidad', 100));
const descuento = Number(arg('descuento', 10));
if (!(cantidad >= 1 && cantidad <= 5000) || !(descuento >= 1 && descuento <= 90)) {
  console.error('Usa: --cantidad (1 a 5000) y --descuento (1 a 90)');
  process.exit(1);
}

// Sin letras que se confunden (0/O, 1/I/L): más fácil de copiar desde una historia de Instagram.
const ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const trozo = (n) => Array.from({ length: n }, () => ALFABETO[randomInt(ALFABETO.length)]).join('');
const normalizar = (c) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');

const codigos = new Set();
while (codigos.size < cantidad) codigos.add(`UC-${trozo(4)}-${trozo(4)}`);
const lista = [...codigos];

mkdirSync('codigos-generados', { recursive: true });
writeFileSync(
  'codigos-generados/codigos-sorteo.csv',
  ['numero,codigo,descuento', ...lista.map((c, i) => `${i + 1},${c},${descuento}%`)].join('\n') + '\n',
);
writeFileSync(
  'codigos-generados/codigos-cargar.json',
  JSON.stringify({ percent: descuento, hashes: lista.map((c) => createHash('sha256').update(normalizar(c)).digest('hex')) }),
);
console.log(`Listo: ${lista.length} códigos de ${descuento}% en la carpeta codigos-generados`);

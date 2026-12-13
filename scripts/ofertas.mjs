// Descuento real en 3 de cada 4 productos: el cliente paga "price" menos el porcentaje.
// Uso: npm run ofertas          (50 %)
//      npm run ofertas -- 20    (otro porcentaje)
//      npm run ofertas -- 0     (quitar ofertas)
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const DB = 'public/data/db.json';
const percent = Number(process.argv[2] ?? 50);
if (!(percent >= 0 && percent <= 90)) throw new Error('El porcentaje debe estar entre 0 y 90.');

const db = JSON.parse(readFileSync(DB, 'utf8'));
copyFileSync(DB, `${DB}.copia-ofertas`);
const key = (p) => `${p.name.toLowerCase()}|${p.price}`;
const keys = [...new Set(db.map(key))];
const enOferta = new Set(keys.filter((_, i) => i % 4 !== 3));
for (const p of db) {
  if (percent && enOferta.has(key(p))) p.discount = percent;
  else delete p.discount;
}
writeFileSync(DB, '[\n' + db.map((p) => '  ' + JSON.stringify(p)).join(',\n') + '\n]\n');
console.log(`Productos en oferta: ${percent ? enOferta.size : 0} de ${keys.length} (${percent} %)`);

// Copia las fotos de productos-con-fotos.json a public/data/db.json (por "id").
// Uso, desde la carpeta del proyecto:  node unir-fotos.js
const fs = require('fs');
const DB = 'public/data/db.json';
const fotos = require('./productos-con-fotos.json').filter((p) => p.images.length);
const db = JSON.parse(fs.readFileSync(DB, 'utf8'));
fs.copyFileSync(DB, DB + '.copia');

const porId = new Map(fotos.map((p) => [p.id, p]));
let cambiados = 0;
for (const p of db) {
  const nuevo = porId.get(p.id);
  if (!nuevo) continue;
  p.images = nuevo.images;
  if (nuevo.referenceImage) p.referenceImage = true;
  else delete p.referenceImage;
  cambiados++;
}
fs.writeFileSync(DB, '[\n' + db.map((p) => '  ' + JSON.stringify(p)).join(',\n') + '\n]\n');
console.log(`${cambiados} de ${fotos.length} productos actualizados. Copia anterior: ${DB}.copia`);

/** Minúsculas y sin tildes, para que "iman" encuentre "Imán". */
export const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

/**
 * Búsqueda tolerante: tildes, mayúsculas, plurales, orden de las palabras, errores de tipeo
 * ("llabero") y de ortografía ("yavero", "jarry poter"). Se usa en la tienda y en el admin.
 */

/** Pasa la palabra a una forma "fonética" del español, para que b/v, s/z/c, h muda, ll/y... den lo mismo. */
export function fold(word: string) {
  return normalize(word)
    .replace(/[^a-z0-9ñ]/g, '')
    .replace(/ñ/g, 'n')
    .replace(/qu(?=[ei])/g, 'k')
    .replace(/gu(?=[ei])/g, 'g')
    .replace(/g(?=[ei])/g, 'j') // "gente" = "jente"
    .replace(/j/g, 'h') // "harry" = "jarry" (la h y la j quedan iguales)
    .replace(/c(?=[ei])/g, 's')
    .replace(/z/g, 's')
    .replace(/c/g, 'k')
    .replace(/q/g, 'k')
    .replace(/v/g, 'b')
    .replace(/w/g, 'u')
    .replace(/ll/g, 'y')
    .replace(/y/g, 'i') // "harry" = "hari", "yavero" = "llavero"
    .replace(/h/g, '')
    .replace(/(.)\1+/g, '$1') // letras repetidas: "harrry", "poter"
    .replace(/(?<=.{3})(es|s)$/, ''); // plural
}

/** Distancia de edición que cuenta como un solo error el cambio de dos letras seguidas ("llavreo"). */
export function distance(a: string, b: string) {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Cuánto se parece una palabra buscada a una palabra del producto: 0 = nada, más es mejor. */
export function wordScore(token: string, word: string) {
  if (!token || !word) return 0;
  if (word === token) return 10;
  if (word.startsWith(token)) return token.length >= 2 ? 8 : 0; // lo que se está escribiendo
  if (token.length >= 3 && word.includes(token)) return 6;
  if (token.length < 3) return 0;
  // Palabras cortas no admiten errores ("mesa" no es "meta"); las largas admiten hasta dos.
  const allowed = token.length >= 8 ? 2 : token.length >= 5 ? 1 : 0;
  if (!allowed) return 0;
  // Compara con la palabra completa y con su comienzo (por si todavía no terminó de escribir).
  const full = distance(token, word);
  const start = distance(token, word.slice(0, token.length));
  const best = Math.min(full, start);
  return best <= allowed ? 4 - best : 0;
}


export const wordsOf = (text: string) => normalize(text).split(/[^a-z0-9ñ]+/).filter(Boolean);

/** Palabras de la búsqueda ya pasadas por `fold`. */
export const queryTokens = (query: string) => wordsOf(query).map(fold).filter(Boolean);

/**
 * Puntaje de un texto para una búsqueda: 0 si alguna palabra no coincide (todas deben coincidir).
 * `name` pesa más que `rest` (colección, categoría, tienda...).
 */
export function textScore(tokens: string[], name: string, rest: string) {
  const nameWords = wordsOf(name).map(fold);
  const words = [...nameWords, ...wordsOf(rest).map(fold)];
  let total = 0;
  for (const token of tokens) {
    const best = Math.max(0, ...words.map((w) => wordScore(token, w)));
    if (!best) return 0;
    total += best + (Math.max(0, ...nameWords.map((w) => wordScore(token, w))) ? 2 : 0);
  }
  // Desempate: a igual parecido, gana el nombre más corto ("Llavero" antes que "Caja con llavero").
  return total + 1 / (1 + nameWords.length);
}

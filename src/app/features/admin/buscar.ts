import { fold, queryTokens, textScore } from '../../core/fuzzy';
import { Row } from './admin.utils';

export { distance, fold, wordScore } from '../../core/fuzzy';

/** Filtra y ordena por parecido. Sin texto, devuelve todo en su orden. */
export function searchRows<T extends Row>(rows: T[], query: string): T[] {
  const tokens = queryTokens(query);
  if (!tokens.length) return rows;
  const scored: { row: T; score: number; i: number }[] = [];
  rows.forEach((row, i) => {
    const score = textScore(tokens, row.name, `${row.id} ${row.collection ?? ''} ${row.category} ${row.store ?? ''} ${row.price} ${row.sold ? 'vendido agotado' : 'disponible'}`);
    if (score) scored.push({ row, score, i });
  });
  return scored.sort((a, b) => b.score - a.score || a.row.name.length - b.row.name.length || a.i - b.i).map((x) => x.row);
}

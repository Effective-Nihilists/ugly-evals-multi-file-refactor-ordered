import { CATALOG } from './catalog.js';
import { type Product } from './types.js';

export function search(query: string): Product[] {
  const q = query.toLowerCase();
  return CATALOG.filter((p) => p.name.toLowerCase().includes(q));
}

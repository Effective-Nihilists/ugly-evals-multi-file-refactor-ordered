import { findBySku, type Product } from './catalog.js';
import { render } from './render.js';

export function lookup(sku: string): string | null {
  const p: Product | undefined = findBySku(sku);
  return p ? render(p) : null;
}

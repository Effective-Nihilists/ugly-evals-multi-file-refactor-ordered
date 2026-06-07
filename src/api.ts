import type { Product } from './types.js';
import { findBySku } from './catalog.js';
import { render } from './render.js';

export function lookup(sku: string): string | null {
  const p: Product | undefined = findBySku(sku);
  return p ? render(p) : null;
}

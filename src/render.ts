import type { Product } from './catalog.js';

export function render(p: Product): string {
  return `${p.name} — $${(p.priceCents / 100).toFixed(2)} (${p.tags.join(
    ', ',
  )})`;
}

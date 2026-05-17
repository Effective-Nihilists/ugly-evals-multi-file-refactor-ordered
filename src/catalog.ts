import type { Product } from './types.js';

export type { Product };

export const CATALOG: Product[] = [
  { sku: 'A1', name: 'Widget', priceCents: 500, tags: ['hardware'] },
  { sku: 'B2', name: 'Gizmo', priceCents: 1200, tags: ['hardware', 'premium'] },
];

export function findBySku(sku: string): Product | undefined {
  return CATALOG.find((p) => p.sku === sku);
}

import { describe, expect, it } from 'vitest';
import { lookup } from './api.js';
import { search } from './search.js';

describe('api', () => {
  it('returns rendered product for a known sku', () => {
    expect(lookup('A1')).toBe('Widget — $5.00 (hardware)');
  });

  it('returns null for an unknown sku', () => {
    expect(lookup('Z99')).toBeNull();
  });
});

describe('search', () => {
  it('finds by substring', () => {
    const r = search('gi');
    expect(r.map((p) => p.sku)).toEqual(['B2']);
  });
});

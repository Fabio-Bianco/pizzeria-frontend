import { describe, expect, it } from 'vitest';
import type { MenuSectionData, Product } from '../../api/types';
import { filterSections, parseStoredIds, pruneIds } from './useMenuFilters';

const gluten = { id: 1, code: 'gluten', name: 'Glutine' } as const;
const milk = { id: 2, code: 'milk', name: 'Latte' } as const;

const product = (id: number, overrides: Partial<Product>): Product => ({
  id,
  name: `p${id}`,
  slug: `p${id}`,
  description: null,
  notes: null,
  price_cents: 500,
  image_url: null,
  is_vegan: false,
  format: null,
  abv: null,
  ingredients: [],
  allergens: [],
  ...overrides,
});

const sections: MenuSectionData[] = [
  {
    section: 'pizzas',
    categories: [
      {
        id: 1,
        name: 'Rosse',
        slug: 'rosse',
        is_white: false,
        products: [product(1, { allergens: [gluten], is_vegan: true }), product(2, { allergens: [gluten, milk] })],
      },
    ],
  },
  {
    section: 'beverages',
    categories: [{ id: 2, name: 'Birre', slug: 'birre', is_white: false, products: [product(3, {})] }],
  },
];

describe('parseStoredIds', () => {
  it('returns [] for missing, malformed or wrongly typed values', () => {
    expect(parseStoredIds(null)).toEqual([]);
    expect(parseStoredIds('{oops')).toEqual([]);
    expect(parseStoredIds('{"a":1}')).toEqual([]);
    expect(parseStoredIds('["1"]')).toEqual([]);
  });

  it('returns valid ids', () => {
    expect(parseStoredIds('[1,2]')).toEqual([1, 2]);
  });
});

describe('pruneIds', () => {
  it('drops unknown ids', () => {
    expect(pruneIds([1, 99], [1, 2])).toEqual([1]);
  });
});

describe('filterSections', () => {
  it('keeps everything without filters', () => {
    expect(filterSections(sections, { vegan: false, excludedAllergenIds: [] })).toEqual(sections);
  });

  it('keeps only vegan products and drops emptied sections', () => {
    const result = filterSections(sections, { vegan: true, excludedAllergenIds: [] });
    expect(result.map((section) => section.section)).toEqual(['pizzas']);
    expect(result[0]?.categories[0]?.products.map((p) => p.id)).toEqual([1]);
  });

  it('hides products containing excluded allergens', () => {
    const result = filterSections(sections, { vegan: false, excludedAllergenIds: [1] });
    expect(result.map((section) => section.section)).toEqual(['beverages']);
  });
});

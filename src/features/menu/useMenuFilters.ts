import { useLocalStorage } from '@mantine/hooks';
import { useMemo, useState } from 'react';
import { z } from 'zod';
import type { Allergen, MenuSectionData, Product } from '../../api/types';

export type MenuFilters = { vegan: boolean; excludedAllergenIds: number[] };

const STORAGE_KEY = 'pizzeria.excludedAllergenIds';

const storedIdsSchema = z.array(z.number().int().describe('Allergen id')).describe('Excluded allergen ids');

export const parseStoredIds = (raw: string | null | undefined): number[] => {
  if (!raw) {
    return [];
  }
  try {
    const parsed = storedIdsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
};

export const pruneIds = (ids: number[], validIds: number[]): number[] =>
  ids.filter((id) => validIds.includes(id));

export const matchesFilters = (product: Product, filters: MenuFilters): boolean =>
  (!filters.vegan || product.is_vegan) &&
  !product.allergens.some((allergen) => filters.excludedAllergenIds.includes(allergen.id));

export const filterSections = (sections: MenuSectionData[], filters: MenuFilters): MenuSectionData[] =>
  sections
    .map((section) => ({
      ...section,
      categories: section.categories
        .map((category) => ({
          ...category,
          products: category.products.filter((product) => matchesFilters(product, filters)),
        }))
        .filter((category) => category.products.length > 0),
    }))
    .filter((section) => section.categories.length > 0);

export const useMenuFilters = (sections: MenuSectionData[], allergens: Allergen[]) => {
  const [vegan, setVegan] = useState(false);
  const [stored, setExcludedAllergenIds] = useLocalStorage<number[]>({
    key: STORAGE_KEY,
    defaultValue: [],
    serialize: JSON.stringify,
    deserialize: parseStoredIds,
    getInitialValueInEffect: false,
  });
  const excludedAllergenIds = useMemo(
    () =>
      pruneIds(
        stored,
        allergens.map((allergen) => allergen.id),
      ),
    [stored, allergens],
  );
  const filteredSections = useMemo(
    () => filterSections(sections, { vegan, excludedAllergenIds }),
    [sections, vegan, excludedAllergenIds],
  );
  return { vegan, setVegan, excludedAllergenIds, setExcludedAllergenIds, filteredSections };
};

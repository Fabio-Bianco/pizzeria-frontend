import type { AllergenCode, MenuSectionKey } from './const';

export type Allergen = { id: number; code: AllergenCode; name: string };

export type IngredientRef = { id: number; name: string };

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  notes: string | null;
  price_cents: number;
  image_url: string | null;
  is_vegan: boolean;
  format: string | null;
  abv: number | null;
  ingredients: IngredientRef[];
  allergens: Allergen[];
};

export type MenuCategory = {
  id: number;
  name: string;
  slug: string;
  is_white: boolean;
  products: Product[];
};

export type MenuSectionData = { section: MenuSectionKey; categories: MenuCategory[] };

export type Menu = { sections: MenuSectionData[]; allergens: Allergen[] };

export type User = { id: number; name: string; email: string };

export type Category = {
  id: number;
  section: MenuSectionKey;
  name: string;
  slug: string;
  is_white: boolean;
  position: number;
};

export type CategoryInput = Pick<Category, 'section' | 'name' | 'is_white' | 'position'>;

export type Ingredient = {
  id: number;
  name: string;
  slug: string;
  is_tomato: boolean;
  allergens: Allergen[];
};

export type IngredientInput = { name: string; is_tomato: boolean; allergen_ids: number[] };

export type AdminProduct = Product & {
  category: { id: number; name: string; section: MenuSectionKey };
  manual_allergens: Allergen[];
};

export type ProductInput = {
  category_id: number;
  name: string;
  description: string | null;
  notes: string | null;
  price_cents: number;
  is_vegan: boolean;
  format: string | null;
  abv: number | null;
  ingredient_ids: number[];
  allergen_ids: number[];
};

export type ProductsFilters = {
  section: MenuSectionKey | null;
  category_id: number | null;
  search: string;
  page: number;
};

export type Paginated<T> = {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
  };
};

export type ErrorBody = { message: string; errors?: Record<string, string[]> };

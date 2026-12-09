export const MENU_SECTIONS = ['pizzas', 'appetizers', 'desserts', 'beverages'] as const;

export type MenuSectionKey = (typeof MENU_SECTIONS)[number];

export const SECTION_LABELS: Record<MenuSectionKey, string> = {
  pizzas: 'Pizze',
  appetizers: 'Antipasti',
  desserts: 'Dolci',
  beverages: 'Bevande',
};

export const ALLERGEN_CODES = [
  'gluten',
  'crustaceans',
  'eggs',
  'fish',
  'peanuts',
  'soy',
  'milk',
  'nuts',
  'celery',
  'mustard',
  'sesame',
  'sulphites',
  'lupin',
  'molluscs',
] as const;

export type AllergenCode = (typeof ALLERGEN_CODES)[number];

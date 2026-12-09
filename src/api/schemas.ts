import { z } from 'zod';
import { ALLERGEN_CODES, MENU_SECTIONS } from './const';
import type {
  AdminProduct,
  Allergen,
  Category,
  ErrorBody,
  Ingredient,
  IngredientRef,
  Menu,
  MenuCategory,
  MenuSectionData,
  Paginated,
  Product,
  User,
} from './types';

export const allergenSchema = z.object({
  id: z.number().int().describe('Allergen id'),
  code: z.enum(ALLERGEN_CODES).describe('EU allergen code'),
  name: z.string().describe('Allergen name in Italian'),
}) satisfies z.ZodType<Allergen>;

export const ingredientRefSchema = z.object({
  id: z.number().int().describe('Ingredient id'),
  name: z.string().describe('Ingredient name'),
}) satisfies z.ZodType<IngredientRef>;

export const productSchema = z.object({
  id: z.number().int().describe('Product id'),
  name: z.string().describe('Product name'),
  slug: z.string().describe('Product slug'),
  description: z.string().nullable().describe('Product description'),
  notes: z.string().nullable().describe('Product notes'),
  price_cents: z.number().int().describe('Price in euro cents'),
  image_url: z.string().nullable().describe('Absolute image URL'),
  is_vegan: z.boolean().describe('Whether the product is vegan'),
  format: z.string().nullable().describe('Beverage format'),
  abv: z.number().nullable().describe('Beverage alcohol by volume'),
  ingredients: z.array(ingredientRefSchema).describe('Product ingredients'),
  allergens: z.array(allergenSchema).describe('Ingredient and manual allergens'),
}) satisfies z.ZodType<Product>;

export const menuCategorySchema = z.object({
  id: z.number().int().describe('Category id'),
  name: z.string().describe('Category name'),
  slug: z.string().describe('Category slug'),
  is_white: z.boolean().describe('Whether the category is white (no tomato)'),
  products: z.array(productSchema).describe('Category products'),
}) satisfies z.ZodType<MenuCategory>;

export const menuSectionSchema = z.object({
  section: z.enum(MENU_SECTIONS).describe('Menu section'),
  categories: z.array(menuCategorySchema).describe('Non-empty categories of the section'),
}) satisfies z.ZodType<MenuSectionData>;

export const menuSchema = z.object({
  sections: z.array(menuSectionSchema).describe('Non-empty sections in menu order'),
  allergens: z.array(allergenSchema).describe('All allergens'),
}) satisfies z.ZodType<Menu>;

export const userSchema = z.object({
  id: z.number().int().describe('User id'),
  name: z.string().describe('User name'),
  email: z.string().describe('User email'),
}) satisfies z.ZodType<User>;

export const categorySchema = z.object({
  id: z.number().int().describe('Category id'),
  section: z.enum(MENU_SECTIONS).describe('Menu section'),
  name: z.string().describe('Category name'),
  slug: z.string().describe('Category slug'),
  is_white: z.boolean().describe('Whether the category is white (no tomato)'),
  position: z.number().int().describe('Sort position'),
}) satisfies z.ZodType<Category>;

export const ingredientSchema = z.object({
  id: z.number().int().describe('Ingredient id'),
  name: z.string().describe('Ingredient name'),
  slug: z.string().describe('Ingredient slug'),
  is_tomato: z.boolean().describe('Whether the ingredient contains tomato'),
  allergens: z.array(allergenSchema).describe('Ingredient allergens'),
}) satisfies z.ZodType<Ingredient>;

export const adminProductSchema = productSchema.extend({
  category: z
    .object({
      id: z.number().int().describe('Category id'),
      name: z.string().describe('Category name'),
      section: z.enum(MENU_SECTIONS).describe('Menu section'),
    })
    .describe('Product category'),
  manual_allergens: z.array(allergenSchema).describe('Manually assigned allergens'),
}) satisfies z.ZodType<AdminProduct>;

export const dataSchema = <T extends z.ZodType>(item: T) =>
  z.object({ data: item.describe('Resource payload') });

export const paginatedSchema = <T extends z.ZodType>(item: T) =>
  z.object({
    data: z.array(item).describe('Page items'),
    links: z
      .object({
        first: z.string().nullable().describe('First page URL'),
        last: z.string().nullable().describe('Last page URL'),
        prev: z.string().nullable().describe('Previous page URL'),
        next: z.string().nullable().describe('Next page URL'),
      })
      .describe('Pagination links'),
    meta: z
      .object({
        current_page: z.number().int().describe('Current page'),
        from: z.number().int().nullable().describe('First item index'),
        last_page: z.number().int().describe('Last page'),
        path: z.string().describe('Base path'),
        per_page: z.number().int().describe('Items per page'),
        to: z.number().int().nullable().describe('Last item index'),
        total: z.number().int().describe('Total items'),
        links: z
          .array(
            z.object({
              url: z.string().nullable().describe('Link URL'),
              label: z.string().describe('Link label'),
              active: z.boolean().describe('Whether the link is the current page'),
            }),
          )
          .describe('Page links'),
      })
      .describe('Pagination metadata'),
  });

export const adminProductsPageSchema = paginatedSchema(
  adminProductSchema,
) satisfies z.ZodType<Paginated<AdminProduct>>;

export const errorBodySchema = z.object({
  message: z.string().describe('Error message'),
  errors: z
    .record(z.string(), z.array(z.string()))
    .optional()
    .describe('Validation errors by field'),
}) satisfies z.ZodType<ErrorBody>;

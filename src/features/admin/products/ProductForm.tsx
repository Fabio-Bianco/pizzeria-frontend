import { Button, Image, Input, MultiSelect, NumberInput, Select, Stack, Switch, Text, TextInput, Textarea } from '@mantine/core';
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import { schemaResolver, useForm } from '@mantine/form';
import { useState } from 'react';
import { z } from 'zod';
import { SECTION_LABELS } from '../../../api/const';
import { useAllergensQuery } from '../../../api/queries/allergens';
import { useCategoriesQuery } from '../../../api/queries/categories';
import { useIngredientsQuery } from '../../../api/queries/ingredients';
import { useDeleteProductImage, useSaveProduct, useUploadProductImage } from '../../../api/queries/products';
import type { AdminProduct, ProductInput } from '../../../api/types';
import { applyFormErrors } from '../../../shared/formErrors';
import { toCents } from '../../../shared/formatPrice';

type FormValues = {
  category_id: string | null;
  name: string;
  description: string;
  notes: string;
  price: number | string;
  is_vegan: boolean;
  format: string;
  abv: number | string;
  ingredient_ids: string[];
  allergen_ids: string[];
};

const required = 'Campo obbligatorio';

const optionalText = z
  .string()
  .transform((value) => (value.trim() === '' ? null : value.trim()));

const productFormSchema = z.object({
  category_id: z
    .string({ error: required })
    .min(1, required)
    .transform(Number)
    .describe('Category id'),
  name: z.string().trim().min(1, required).describe('Product name'),
  description: optionalText.describe('Product description'),
  notes: optionalText.describe('Product notes'),
  price: z.number({ error: required }).min(0).max(1000).describe('Price in euro'),
  is_vegan: z.boolean().describe('Whether the product is vegan'),
  format: optionalText.describe('Beverage format'),
  abv: z
    .union([z.literal('').transform(() => null), z.number().min(0).max(99.9)])
    .describe('Beverage alcohol by volume'),
  ingredient_ids: z
    .array(z.string())
    .transform((ids) => ids.map(Number))
    .describe('Ingredient ids'),
  allergen_ids: z
    .array(z.string())
    .transform((ids) => ids.map(Number))
    .describe('Manual allergen ids'),
});

const IMAGE_TYPES = [MIME_TYPES.jpeg, MIME_TYPES.png, MIME_TYPES.webp];
const IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export const ProductForm = ({ product, onDone }: { product: AdminProduct | null; onDone: () => void }) => {
  const save = useSaveProduct();
  const upload = useUploadProductImage();
  const removeImage = useDeleteProductImage();
  const { data: categories = [] } = useCategoriesQuery();
  const { data: ingredients = [] } = useIngredientsQuery();
  const { data: allergens = [] } = useAllergensQuery();
  const [file, setFile] = useState<File | null>(null);
  const [savedId, setSavedId] = useState<number | null>(null);
  const form = useForm<FormValues>({
    initialValues: {
      category_id: product ? String(product.category.id) : null,
      name: product?.name ?? '',
      description: product?.description ?? '',
      notes: product?.notes ?? '',
      price: product ? product.price_cents / 100 : '',
      is_vegan: product?.is_vegan ?? false,
      format: product?.format ?? '',
      abv: product?.abv ?? '',
      ingredient_ids: product?.ingredients.map((ingredient) => String(ingredient.id)) ?? [],
      allergen_ids: product?.manual_allergens.map((allergen) => String(allergen.id)) ?? [],
    },
    validate: schemaResolver(productFormSchema, { sync: true }),
  });

  const isBeverage = categories.find((category) => String(category.id) === form.values.category_id)?.section === 'beverages';
  const productId = product?.id ?? savedId;

  const submit = form.onSubmit(async (values) => {
    const { price, ...parsed } = productFormSchema.parse(values);
    const body: ProductInput = {
      ...parsed,
      price_cents: toCents(price),
      format: isBeverage ? parsed.format : null,
      abv: isBeverage ? parsed.abv : null,
    };
    try {
      const saved = await save.mutateAsync({ id: productId, body });
      setSavedId(saved.id);
      if (file) {
        await upload.mutateAsync({ id: saved.id, file });
      }
      onDone();
    } catch (error) {
      applyFormErrors(form, error);
    }
  });

  return (
    <form onSubmit={submit}>
      <Stack>
        <Select
          label="Categoria"
          data={categories.map((category) => ({
            value: String(category.id),
            label: `${SECTION_LABELS[category.section]} - ${category.name}`,
          }))}
          {...form.getInputProps('category_id')}
        />
        <TextInput label="Nome" {...form.getInputProps('name')} />
        <Textarea label="Descrizione" autosize {...form.getInputProps('description')} />
        <TextInput label="Note" {...form.getInputProps('notes')} />
        <NumberInput label="Prezzo (€)" decimalScale={2} fixedDecimalScale min={0} max={1000} {...form.getInputProps('price')} />
        <Switch label="Vegano" {...form.getInputProps('is_vegan', { type: 'checkbox' })} />
        {isBeverage && (
          <>
            <TextInput label="Formato" {...form.getInputProps('format')} />
            <NumberInput label="Gradazione (% vol.)" decimalScale={1} min={0} max={99.9} {...form.getInputProps('abv')} />
          </>
        )}
        <MultiSelect
          label="Ingredienti"
          searchable
          data={ingredients.map((ingredient) => ({ value: String(ingredient.id), label: ingredient.name }))}
          {...form.getInputProps('ingredient_ids')}
        />
        <MultiSelect
          label="Allergeni aggiuntivi"
          searchable
          data={allergens.map((allergen) => ({ value: String(allergen.id), label: allergen.name }))}
          {...form.getInputProps('allergen_ids')}
        />
        <Input.Wrapper label="Immagine" error={form.errors.image}>
          {product !== null && product.image_url !== null && (
            <Stack gap="xs" mb="xs">
              <Image src={product.image_url} alt={product.name} h={120} fit="contain" />
              <Button
                variant="light"
                color="red"
                loading={removeImage.isPending}
                onClick={() => removeImage.mutate(product.id, { onSuccess: onDone })}
              >
                Rimuovi immagine
              </Button>
            </Stack>
          )}
          <Dropzone
            accept={IMAGE_TYPES}
            maxSize={IMAGE_MAX_BYTES}
            multiple={false}
            onDrop={(files) => {
              setFile(files[0] ?? null);
              form.clearFieldError('image');
            }}
            onReject={() => form.setFieldError('image', 'File non valido: jpg, png o webp, max 2 MB')}
          >
            <Text ta="center">{file ? file.name : 'Trascina un file o clicca per scegliere (jpg, png, webp, max 2 MB)'}</Text>
          </Dropzone>
        </Input.Wrapper>
        <Button type="submit" loading={save.isPending || upload.isPending}>
          Salva
        </Button>
      </Stack>
    </form>
  );
};

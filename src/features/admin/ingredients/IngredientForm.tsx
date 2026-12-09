import { Button, MultiSelect, Stack, Switch, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { z } from 'zod';
import { useAllergensQuery } from '../../../api/queries/allergens';
import { useSaveIngredient } from '../../../api/queries/ingredients';
import type { Ingredient, IngredientInput } from '../../../api/types';
import { applyFormErrors } from '../../../shared/formErrors';

type FormValues = { name: string; is_tomato: boolean; allergen_ids: string[] };

const ingredientFormSchema = z.object({
  name: z.string().trim().min(1, 'Campo obbligatorio').describe('Ingredient name'),
  is_tomato: z.boolean().describe('Whether the ingredient contains tomato'),
  allergen_ids: z
    .array(z.string())
    .transform((ids) => ids.map(Number))
    .describe('Allergen ids'),
}) satisfies z.ZodType<IngredientInput>;

export const IngredientForm = ({ ingredient, onDone }: { ingredient: Ingredient | null; onDone: () => void }) => {
  const save = useSaveIngredient();
  const { data: allergens = [] } = useAllergensQuery();
  const form = useForm<FormValues>({
    initialValues: {
      name: ingredient?.name ?? '',
      is_tomato: ingredient?.is_tomato ?? false,
      allergen_ids: ingredient?.allergens.map((allergen) => String(allergen.id)) ?? [],
    },
    validate: schemaResolver(ingredientFormSchema, { sync: true }),
  });

  return (
    <form
      onSubmit={form.onSubmit((values) =>
        save.mutate(
          { id: ingredient?.id ?? null, body: ingredientFormSchema.parse(values) },
          { onSuccess: onDone, onError: (error) => applyFormErrors(form, error) },
        ),
      )}
    >
      <Stack>
        <TextInput label="Nome" {...form.getInputProps('name')} />
        <Switch label="Contiene pomodoro" {...form.getInputProps('is_tomato', { type: 'checkbox' })} />
        <MultiSelect
          label="Allergeni"
          searchable
          data={allergens.map((allergen) => ({ value: String(allergen.id), label: allergen.name }))}
          {...form.getInputProps('allergen_ids')}
        />
        <Button type="submit" loading={save.isPending}>
          Salva
        </Button>
      </Stack>
    </form>
  );
};

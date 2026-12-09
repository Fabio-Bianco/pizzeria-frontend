import { Button, NumberInput, Select, Stack, Switch, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { z } from 'zod';
import { MENU_SECTIONS, SECTION_LABELS } from '../../../api/const';
import { useSaveCategory } from '../../../api/queries/categories';
import type { Category, CategoryInput } from '../../../api/types';
import { applyFormErrors } from '../../../shared/formErrors';

type FormValues = { section: string | null; name: string; is_white: boolean; position: number | string };

const required = 'Campo obbligatorio';

const categoryFormSchema = z.object({
  section: z.enum(MENU_SECTIONS, { error: required }).describe('Menu section'),
  name: z.string().trim().min(1, required).describe('Category name'),
  is_white: z.boolean().describe('Whether the category is white (no tomato)'),
  position: z.number({ error: required }).int().min(0).describe('Sort position'),
}) satisfies z.ZodType<CategoryInput>;

const SECTION_OPTIONS = MENU_SECTIONS.map((section) => ({ value: section, label: SECTION_LABELS[section] }));

export const CategoryForm = ({ category, onDone }: { category: Category | null; onDone: () => void }) => {
  const save = useSaveCategory();
  const form = useForm<FormValues>({
    initialValues: {
      section: category?.section ?? null,
      name: category?.name ?? '',
      is_white: category?.is_white ?? false,
      position: category?.position ?? 0,
    },
    validate: schemaResolver(categoryFormSchema, { sync: true }),
  });

  return (
    <form
      onSubmit={form.onSubmit((values) =>
        save.mutate(
          { id: category?.id ?? null, body: categoryFormSchema.parse(values) },
          { onSuccess: onDone, onError: (error) => applyFormErrors(form, error) },
        ),
      )}
    >
      <Stack>
        <Select label="Sezione" data={SECTION_OPTIONS} {...form.getInputProps('section')} />
        <TextInput label="Nome" {...form.getInputProps('name')} />
        <NumberInput label="Posizione" allowDecimal={false} min={0} {...form.getInputProps('position')} />
        <Switch label="Categoria bianca (senza pomodoro)" {...form.getInputProps('is_white', { type: 'checkbox' })} />
        <Button type="submit" loading={save.isPending}>
          Salva
        </Button>
      </Stack>
    </form>
  );
};

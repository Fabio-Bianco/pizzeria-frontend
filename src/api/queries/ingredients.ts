import { useMutation, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { API, api } from '../client';
import { dataSchema, ingredientSchema } from '../schemas';
import type { Ingredient, IngredientInput } from '../types';
import { useInvalidateContent } from './invalidate';

const ingredientsResponseSchema = dataSchema(z.array(ingredientSchema));
const ingredientResponseSchema = dataSchema(ingredientSchema);

export const useIngredientsQuery = () =>
  useQuery({
    queryKey: ['admin', 'ingredients'],
    queryFn: async () => {
      const res = await api.get<unknown>(`${API}/admin/ingredients`);
      return ingredientsResponseSchema.parse(res.data).data;
    },
  });

export const useSaveIngredient = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async ({ id, body }: { id: number | null; body: IngredientInput }): Promise<Ingredient> => {
      const res =
        id === null
          ? await api.post<unknown>(`${API}/admin/ingredients`, body)
          : await api.put<unknown>(`${API}/admin/ingredients/${id}`, body);
      return ingredientResponseSchema.parse(res.data).data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteIngredient = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      await api.delete(`${API}/admin/ingredients/${id}`);
    },
    onSuccess: invalidate,
  });
};

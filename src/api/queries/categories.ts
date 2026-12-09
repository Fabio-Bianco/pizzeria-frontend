import { useMutation, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { API, api } from '../client';
import { categorySchema, dataSchema } from '../schemas';
import type { Category, CategoryInput } from '../types';
import { useInvalidateContent } from './invalidate';

const categoriesResponseSchema = dataSchema(z.array(categorySchema));
const categoryResponseSchema = dataSchema(categorySchema);

export const useCategoriesQuery = () =>
  useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: async () => {
      const res = await api.get<unknown>(`${API}/admin/categories`);
      return categoriesResponseSchema.parse(res.data).data;
    },
  });

export const useSaveCategory = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async ({ id, body }: { id: number | null; body: CategoryInput }): Promise<Category> => {
      const res =
        id === null
          ? await api.post<unknown>(`${API}/admin/categories`, body)
          : await api.put<unknown>(`${API}/admin/categories/${id}`, body);
      return categoryResponseSchema.parse(res.data).data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteCategory = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      await api.delete(`${API}/admin/categories/${id}`);
    },
    onSuccess: invalidate,
  });
};

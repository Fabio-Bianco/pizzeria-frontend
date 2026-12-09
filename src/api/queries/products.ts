import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import { API, api } from '../client';
import { adminProductSchema, adminProductsPageSchema, dataSchema } from '../schemas';
import type { AdminProduct, ProductInput, ProductsFilters } from '../types';
import { useInvalidateContent } from './invalidate';

const productResponseSchema = dataSchema(adminProductSchema);

export const useProductsQuery = (filters: ProductsFilters) =>
  useQuery({
    queryKey: ['admin', 'products', filters],
    queryFn: async () => {
      const res = await api.get<unknown>(`${API}/admin/products`, {
        params: {
          section: filters.section ?? undefined,
          category_id: filters.category_id ?? undefined,
          search: filters.search || undefined,
          page: filters.page,
        },
      });
      return adminProductsPageSchema.parse(res.data);
    },
    placeholderData: keepPreviousData,
  });

export const useSaveProduct = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async ({ id, body }: { id: number | null; body: ProductInput }): Promise<AdminProduct> => {
      const res =
        id === null
          ? await api.post<unknown>(`${API}/admin/products`, body)
          : await api.put<unknown>(`${API}/admin/products/${id}`, body);
      return productResponseSchema.parse(res.data).data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteProduct = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      await api.delete(`${API}/admin/products/${id}`);
    },
    onSuccess: invalidate,
  });
};

export const useUploadProductImage = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async ({ id, file }: { id: number; file: File }): Promise<AdminProduct> => {
      const body = new FormData();
      body.append('image', file);
      const res = await api.post<unknown>(`${API}/admin/products/${id}/image`, body);
      return productResponseSchema.parse(res.data).data;
    },
    onSuccess: invalidate,
  });
};

export const useDeleteProductImage = () => {
  const invalidate = useInvalidateContent();
  return useMutation({
    mutationFn: async (id: number): Promise<AdminProduct> => {
      const res = await api.delete<unknown>(`${API}/admin/products/${id}/image`);
      return productResponseSchema.parse(res.data).data;
    },
    onSuccess: invalidate,
  });
};

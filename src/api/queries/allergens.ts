import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { API, api } from '../client';
import { allergenSchema, dataSchema } from '../schemas';

const allergensResponseSchema = dataSchema(z.array(allergenSchema));

export const useAllergensQuery = () =>
  useQuery({
    queryKey: ['admin', 'allergens'],
    queryFn: async () => {
      const res = await api.get<unknown>(`${API}/admin/allergens`);
      return allergensResponseSchema.parse(res.data).data;
    },
  });

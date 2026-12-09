import { useQuery } from '@tanstack/react-query';
import { API, api } from '../client';
import { dataSchema, menuSchema } from '../schemas';

const menuResponseSchema = dataSchema(menuSchema);

export const useMenuQuery = () =>
  useQuery({
    queryKey: ['menu'],
    queryFn: async () => {
      const res = await api.get<unknown>(`${API}/menu`);
      return menuResponseSchema.parse(res.data).data;
    },
  });

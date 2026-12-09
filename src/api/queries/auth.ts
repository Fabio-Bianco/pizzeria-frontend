import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { API, ApiError, api } from '../client';
import { dataSchema, userSchema } from '../schemas';
import type { User } from '../types';

const userResponseSchema = dataSchema(userSchema);

const meKey = ['auth', 'me'] as const;

export const useMeQuery = () =>
  useQuery({
    queryKey: meKey,
    queryFn: async (): Promise<User | null> => {
      try {
        const res = await api.get<unknown>(`${API}/auth/me`);
        return userResponseSchema.parse(res.data).data;
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          return null;
        }
        throw error;
      }
    },
  });

export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }): Promise<User> => {
      await api.get('/sanctum/csrf-cookie');
      const res = await api.post<unknown>(`${API}/auth/login`, credentials);
      return userResponseSchema.parse(res.data).data;
    },
    onSuccess: (user) => queryClient.setQueryData(meKey, user),
  });
};

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<void> => {
      await api.post(`${API}/auth/logout`);
    },
    onSuccess: () => {
      queryClient.clear();
      queryClient.setQueryData(meKey, null);
    },
  });
};

import { useQueryClient } from '@tanstack/react-query';

export const useInvalidateContent = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ['admin'] }),
      queryClient.invalidateQueries({ queryKey: ['menu'] }),
    ]);
};

import { notifications } from '@mantine/notifications';
import { ApiError } from '../api/client';

export const notifyError = (error: unknown): void => {
  if (error instanceof ApiError && error.status === 422) {
    return;
  }
  notifications.show({
    color: 'red',
    title: 'Errore',
    message: error instanceof ApiError ? error.message : 'Errore imprevisto',
  });
};

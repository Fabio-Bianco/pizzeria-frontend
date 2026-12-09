import type { UseFormReturnType } from '@mantine/form';
import { ApiError } from '../api/client';

export const applyFormErrors = <Values>(form: UseFormReturnType<Values>, error: unknown): void => {
  if (error instanceof ApiError && error.errors) {
    form.setErrors(Object.fromEntries(Object.entries(error.errors).map(([field, messages]) => [field, messages.join(' ')])));
  }
};

import axios from 'axios';
import { errorBodySchema } from './schemas';

export const API = '/api/v1';

export class ApiError extends Error {
  readonly status: number;
  readonly errors: Record<string, string[]> | undefined;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  withCredentials: true,
  withXSRFToken: true,
  headers: { Accept: 'application/json' },
});

api.interceptors.response.use(undefined, (error: unknown) => {
  if (!axios.isAxiosError(error)) {
    throw error;
  }
  const body = errorBodySchema.safeParse(error.response?.data);
  throw new ApiError(
    error.response?.status ?? 0,
    body.success ? body.data.message : error.message,
    body.success ? body.data.errors : undefined,
  );
});

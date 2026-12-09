import { Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { Navigate } from 'react-router-dom';
import { z } from 'zod';
import { useLoginMutation, useMeQuery } from '../../../api/queries/auth';
import { applyFormErrors } from '../../../shared/formErrors';

const loginSchema = z.object({
  email: z.string().min(1, 'Campo obbligatorio').describe('Login email'),
  password: z.string().min(1, 'Campo obbligatorio').describe('Login password'),
});

export const LoginPage = () => {
  const { data: me } = useMeQuery();
  const login = useLoginMutation();
  const form = useForm({
    mode: 'controlled',
    initialValues: { email: '', password: '' },
    validate: schemaResolver(loginSchema, { sync: true }),
  });

  if (me) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <Container component="main" size="xs" py="xl">
      <Title order={1} mb="md">
        Accesso amministrazione
      </Title>
      <form
        onSubmit={form.onSubmit((values) =>
          login.mutate(values, { onError: (error) => applyFormErrors(form, error) }),
        )}
      >
        <Stack>
          <TextInput label="Email" type="email" autoComplete="username" {...form.getInputProps('email')} />
          <PasswordInput label="Password" autoComplete="current-password" {...form.getInputProps('password')} />
          <Button type="submit" loading={login.isPending}>
            Accedi
          </Button>
        </Stack>
      </form>
    </Container>
  );
};

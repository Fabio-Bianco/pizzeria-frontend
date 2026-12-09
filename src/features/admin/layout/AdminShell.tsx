import { AppShell, Button, Group } from '@mantine/core';
import { NavLink, Outlet } from 'react-router-dom';
import { useLogoutMutation } from '../../../api/queries/auth';

const LINKS = [
  { to: '/admin/products', label: 'Prodotti' },
  { to: '/admin/categories', label: 'Categorie' },
  { to: '/admin/ingredients', label: 'Ingredienti' },
];

export const AdminShell = () => {
  const logout = useLogoutMutation();

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group component="nav" gap="xs">
            {LINKS.map((link) => (
              <Button key={link.to} component={NavLink} to={link.to} variant="subtle">
                {link.label}
              </Button>
            ))}
            <Button component={NavLink} to="/" variant="subtle" color="gray">
              Menu pubblico
            </Button>
          </Group>
          <Button variant="light" loading={logout.isPending} onClick={() => logout.mutate()}>
            Esci
          </Button>
        </Group>
      </AppShell.Header>
      <AppShell.Main component="main">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

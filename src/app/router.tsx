import { Navigate, createBrowserRouter } from 'react-router-dom';
import { MenuPage } from '../features/menu/MenuPage';

export const router = createBrowserRouter([
  { path: '/', element: <MenuPage /> },
  {
    path: '/admin/login',
    lazy: async () => ({ Component: (await import('../features/admin/auth/LoginPage')).LoginPage }),
  },
  {
    path: '/admin',
    lazy: async () => ({ Component: (await import('../features/admin/auth/AuthGuard')).AuthGuard }),
    children: [
      {
        lazy: async () => ({ Component: (await import('../features/admin/layout/AdminShell')).AdminShell }),
        children: [
          { index: true, element: <Navigate to="/admin/products" replace /> },
          {
            path: 'products',
            lazy: async () => ({ Component: (await import('../features/admin/products/ProductsPage')).ProductsPage }),
          },
          {
            path: 'categories',
            lazy: async () => ({ Component: (await import('../features/admin/categories/CategoriesPage')).CategoriesPage }),
          },
          {
            path: 'ingredients',
            lazy: async () => ({ Component: (await import('../features/admin/ingredients/IngredientsPage')).IngredientsPage }),
          },
        ],
      },
    ],
  },
]);

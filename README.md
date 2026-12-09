# Pizzeria frontend

React 19 + TypeScript + Mantine + TanStack Query. Serves the public menu (`/`) and the admin area (`/admin`).
Talks to the Laravel API in `pizzeria-backend` (Sanctum SPA cookie auth).

## Setup

```sh
npm install
cp .env.example .env
npm run dev
```

The backend must run on `http://localhost:8000`. Vite (port 5173) proxies `/api`, `/sanctum` and `/storage` to it, so no CORS setup is needed.

## Environment

| Variable | Purpose | Default |
|---|---|---|
| `VITE_PROXY_TARGET` | Backend URL used by the Vite dev proxy | `http://localhost:8000` |
| `VITE_API_URL` | Absolute API base URL baked into the build. Leave empty to use same-origin paths | empty |

`.env` is not tracked; edit `.env.example` to document new variables.

## Commands

| Command | Action |
|---|---|
| `npm run dev` | Dev server on port 5173 |
| `npm run typecheck` | TypeScript strict check |
| `npm run lint` | ESLint (typescript-eslint, react-hooks, jsx-a11y) |
| `npm run build` | Typecheck and production build in `dist/` |
| `npm test` | Vitest (filter logic, price formatting) |

## Layout

- `src/api`: axios client, zod schemas mirroring the API contract, TanStack Query hooks
- `src/features/menu`: public menu with vegan and allergen filters
- `src/features/admin`: login, categories, ingredients, products (with image upload)
- `src/shared`: helpers

Admin login requires a user with `is_admin = true` (seeded from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in the backend).

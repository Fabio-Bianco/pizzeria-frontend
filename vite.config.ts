import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const target = env.VITE_PROXY_TARGET ?? 'http://localhost:8000';
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target, changeOrigin: true },
        '/sanctum': { target, changeOrigin: true },
        '/storage': { target, changeOrigin: true },
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id: string) => {
            const match = /node_modules\/(?<pkg>@[^/]+\/[^/]+|[^/]+)/.exec(id);
            if (match?.groups?.pkg === undefined) {
              return undefined;
            }
            const pkg = match.groups.pkg;
            if (pkg.startsWith('@mantine/')) {
              return 'vendor-mantine';
            }
            if (pkg.startsWith('@tanstack/') || pkg === 'zod') {
              return 'vendor-data';
            }
            if (pkg === 'react' || pkg === 'react-dom' || pkg.startsWith('react-router') || pkg === 'scheduler') {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
  };
});

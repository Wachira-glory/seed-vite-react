import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const ReactCompilerConfig = { /* ... */ };

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const enableReactCompiler = env.VITE_REACT_COMPILER === 'true';
  const enableDevRoutes = env.VITE_ENABLE_DEV_ROUTES === 'true'
    || (mode === 'development' && env.VITE_ENABLE_DEV_ROUTES !== 'false');

  return {
    define: {
      __ENABLE_DEV_ROUTES__: JSON.stringify(enableDevRoutes),
    },
    plugins: [
      react({
        babel: {
          plugins: [
            ...(enableReactCompiler ? [["babel-plugin-react-compiler", ReactCompilerConfig]] : []),
          ],
        },
      }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-error-boundary', 'react-helmet-async'],
            'vendor-tanstack': ['@tanstack/react-query', '@tanstack/react-router'],
            'vendor-supabase': ['@supabase/supabase-js'],
            'vendor-utils': ['zod', 'react-hook-form', 'clsx', 'tailwind-merge', 'zustand'],
          },
        },
      },
    },
    base: env.BASE_URL || '/',
  }
})

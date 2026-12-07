import { defineConfig, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [{
    name: 'oasis-legacy-jsx',
    enforce: 'pre',
    transform(source, id) {
      const packagePath = id.replaceAll(String.fromCharCode(92), '/');
      if (packagePath.includes('/@oasisomniverse/react/src/') && packagePath.endsWith('.js')) {
        return transformWithEsbuild(source, id, { loader: 'jsx', jsx: 'automatic' });
      }
    }
  }, react()],
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  server: { port: 3000 },
  build: { outDir: 'dist' }
});

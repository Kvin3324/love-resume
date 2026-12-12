import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { seoPages } from './seo/plugin';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue(), seoPages()],
  build: {
    rollupOptions: {
      input: ['index.html', 'en/index.html'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});

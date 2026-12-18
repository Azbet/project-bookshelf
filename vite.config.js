import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/project-bookshelf/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shoppingList: resolve(__dirname, 'shopping-list.html'),
        signup: resolve(__dirname, 'signup.html'),
      },
    },
  },
});
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/project-bookshelf/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        signup: resolve(__dirname, 'src/signup.html'),
        shoppingList: resolve(__dirname, 'src/shopping-list.html'),
      },
    },
  },
});
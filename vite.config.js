import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { chapterPages } from './src/chapter-pages.js';

export default defineConfig({
  base: './',
  build: {
    modulePreload: false,
    rolldownOptions: {
      input: Object.fromEntries(chapterPages.map(({ key, file }) => [key, resolve(import.meta.dirname, file)])),
    },
  },
  oxc: {
    jsx: { runtime: 'automatic' },
  },
});

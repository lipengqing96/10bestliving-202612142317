// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://10bestliving.com',
  vite: {
    css: {
      preprocessorOptions: {
        css: {
          additionalData: `@import "tailwindcss";`,
        },
      },
    },
    plugins: [tailwindcss()],
  },
});

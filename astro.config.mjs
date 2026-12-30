import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Il workflow di GitHub Pages imposta SITE e BASE_PATH da solo.
  // Altrove il sito è alla radice di siamoape.it.
  site: process.env.SITE || 'https://siamoape.it',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
});

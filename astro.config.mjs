import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Il workflow di GitHub Pages imposta SITE e BASE_PATH da solo.
  // Altrove il sito è alla radice di associazioneape.org.
  site: process.env.SITE || 'https://associazioneape.org',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
});

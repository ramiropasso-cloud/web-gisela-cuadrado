import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio definitivo
export default defineConfig({
  site: 'https://giselacuadrado.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/privacidad') })],
});

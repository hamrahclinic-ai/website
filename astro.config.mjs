import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hamrah-clinic.ir',
  integrations: [sitemap()],
});

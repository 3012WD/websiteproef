import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.PROEFSITE_URL || undefined,
  base: process.env.PROEFSITE_PAD || '/',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
});

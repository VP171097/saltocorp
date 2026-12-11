import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://saltocorp.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true },
});

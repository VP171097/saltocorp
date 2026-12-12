import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// Deploy config comes from env so the same code builds for saltocorp.com (root)
// or a GitHub Pages project site (e.g. https://user.github.io/saltocorp/).
const site = process.env.SITE_URL || 'https://saltocorp.com';
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '') || '/';

// Prefix root-relative links/assets in generated HTML with the base path.
const rebase = () => ({
  name: 'rebase-root-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (base === '/') return;
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) await walk(p);
          else if (e.name.endsWith('.html')) {
            let h = await readFile(p, 'utf8');
            h = h.replace(/(\s(?:href|src|content|data-endpoint)=")\/(?!\/)(?!saltocorp\/)/g, `$1${base}/`);
            await writeFile(p, h);
          }
        }
      };
      await walk(fileURLToPath(dir));
    },
  },
});

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true },
  integrations: [sitemap({ filter: (u) => !u.includes('/404') }), rebase()],
});

// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployment target is controlled by environment variables so the same source
 * works on https://ayselrahimli.github.io and on a custom domain later.
 *   SITE_URL  – absolute origin, e.g. https://ayselrahimli.github.io (default)
 *   BASE_PATH – sub-path, "/" for a user site or custom domain,
 *               "/<repo>" if published as a project site.
 */
const site = process.env.SITE_URL ?? 'https://ayselrahimli.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
  markdown: { shikiConfig: { theme: 'github-light-high-contrast', wrap: false } },
  build: { format: 'directory' },
});

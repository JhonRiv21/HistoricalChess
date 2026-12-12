// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://historical-chess.riverogz.com',
  output: 'static',
  // The site root only sends readers to /es/ or /en/, so it stays out of the sitemap.
  integrations: [svelte(), sitemap({ filter: (page) => new URL(page).pathname !== '/' })],
  // Photos are shown in grayscale on a tinted background, so lower quality does not show and pages load faster.
  image: {
    service: { entrypoint: 'astro/assets/services/sharp', config: { avif: { quality: 40 }, webp: { quality: 72 } } },
  },
  // Downloaded at build time and served from the site: no request to Google when a page loads.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Sofia Sans Extra Condensed',
      cssVariable: '--font-display',
      weights: ['700 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Arial Narrow', 'Helvetica Neue', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Sofia Sans',
      cssVariable: '--font-body',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    // The root is src/pages/index.astro, which picks the reader's language; Astro's own redirect page waits 2 s.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});

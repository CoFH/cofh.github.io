import { satteri, satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, sharpImageService } from 'astro/config';
import pagefind from 'astro-pagefind';

import { REDIRECTS } from './redirects.ts';
import { headingAnchors } from './src/plugins/heading-anchors.ts';
import { recipeCheck } from './src/plugins/recipe-check/index.ts';
import { redirectCheck } from './src/plugins/redirect-check.ts';

export default defineConfig({
  site: 'https://teamcofh.com',
  build: { format: 'directory' },
  prerenderConflictBehavior: 'error',
  redirects: REDIRECTS,
  image: {
    service: sharpImageService({ webp: { lossless: true } }),
  },
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { definitionList: true },
      hastPlugins: [satteriHeadingIdsPlugin(), headingAnchors],
    }),
  },
  integrations: [
    mdx(),
    recipeCheck(),
    redirectCheck(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
    pagefind(),
  ],
  experimental: {
    parallelPrerender: true,
  },
  vite: {
    // Keep small scripts and stylesheets as separate (cacheable) assets,
    // instead of inlining them into every page
    build: { assetsInlineLimit: 0 },
  },
});

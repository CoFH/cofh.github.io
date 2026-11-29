import { satteri, satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, sharpImageService } from 'astro/config';
import pagefind from 'astro-pagefind';

import { REDIRECTS } from './redirects.ts';
import { fileLinks } from './src/plugins/file-links.ts';
import { headingAnchors } from './src/plugins/heading-anchors.ts';
import { linkCheck } from './src/plugins/link-check.ts';
import { recipeCheck } from './src/plugins/recipe-check/index.ts';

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
      hastPlugins: [satteriHeadingIdsPlugin(), headingAnchors, fileLinks],
    }),
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
    pagefind(),
    recipeCheck(),
    linkCheck(),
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

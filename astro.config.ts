import { satteri, satteriHeadingIdsPlugin } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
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
    service: {
      entrypoint: './src/lib/image-service.ts',
      config: { webp: { lossless: true } },
    },
  },
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { definitionList: true },
      hastPlugins: [satteriHeadingIdsPlugin(), headingAnchors, fileLinks],
    }),
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Minecraft',
      cssVariable: '--font-minecraft',
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            src: ['./src/fonts/minecraft.woff2'],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Minecraft (1.12 and below)',
      cssVariable: '--font-minecraft-old',
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            src: ['./src/fonts/minecraft-old.woff2'],
          },
        ],
      },
    },
  ],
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

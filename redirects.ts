import type { AstroConfig } from 'astro';

function defineRedirects(mapping: Record<string, string[]>): AstroConfig['redirects'] {
  const result: Record<string, string> = {};

  for (const [toUrl, fromUrls] of Object.entries(mapping)) {
    for (const fromUrl of fromUrls) {
      if (Object.hasOwn(result, fromUrl)) {
        throw new Error(`'${fromUrl}' redirects to both '${result[fromUrl]}' and '${toUrl}'`);
      }

      result[fromUrl] = toUrl;
    }
  }

  return result;
}

export const REDIRECTS = defineRedirects({
  '/faq/': ['/docs/terminology'],
  '/faq/#team-cofh': ['/about'],
  '/faq/#what-is-redstone-flux-rf': ['/docs/redstone-flux'],
  '/blog/': ['/archive', '/posts/page-2', '/posts/page-3'],
  '/posts/2014/10/10/redstone-flux-a-primer/': ['/docs/redstone-flux/redstone-flux-a-primer'],

  '/mods/': ['/docs', '/downloads'],

  '/mods/1.18/#redstone-arsenal': ['/docs/1.18/redstone-arsenal'],

  '/mods/1.16/#thermal-foundation': [
    '/docs/1.16/thermal-series',
    '/docs/1.16/thermal-series/thermalpedia',
  ],
  '/mods/1.16/#redstone-arsenal': ['/docs/1.16/redstone-arsenal'],
  '/mods/1.16/#archers-paradox': [
    '/docs/1.16/archers-paradox',
    '/docs/1.16/archers-paradox/blaze-arrow',
    '/docs/1.16/archers-paradox/challenge-arrow',
    '/docs/1.16/archers-paradox/diamond-arrow',
    '/docs/1.16/archers-paradox/displacement-arrow',
    '/docs/1.16/archers-paradox/ender-arrow',
    '/docs/1.16/archers-paradox/explosive-arrow',
    '/docs/1.16/archers-paradox/frost-arrow',
    '/docs/1.16/archers-paradox/glowstone-arrow',
    '/docs/1.16/archers-paradox/lightning-arrow',
    '/docs/1.16/archers-paradox/phantasmal-arrow',
    '/docs/1.16/archers-paradox/prismarine-arrow',
    '/docs/1.16/archers-paradox/quartz-arrow',
    '/docs/1.16/archers-paradox/redstone-arrow',
    '/docs/1.16/archers-paradox/shulker-arrow',
    '/docs/1.16/archers-paradox/slime-arrow',
    '/docs/1.16/archers-paradox/spore-arrow',
    '/docs/1.16/archers-paradox/training-arrow',
    '/docs/1.16/archers-paradox/verdant-arrow',
  ],
  '/mods/1.16/#ensorcellation': ['/docs/1.16/ensorcellation'],

  '/mods/1.15/#cofh-core': [
    '/docs/1.15/cofh-core',
    '/docs/1.15/cofh-core/commands',
    '/docs/1.15/cofh-core/ectoplasm',
    '/docs/1.15/cofh-core/status-effects',
    '/docs/1.15/cofh-core/tweaks',
  ],

  '/mods/1.12/': ['/docs/1.12'],
});

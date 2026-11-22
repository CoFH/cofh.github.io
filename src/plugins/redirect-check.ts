import type { AstroConfig, AstroIntegration } from 'astro';
import { readFile } from 'node:fs/promises';

/**
 * A build-time check that ensures every redirect in Astro's `redirects` option leads to a built
 * page, and to an element with a matching `id` when the destination has a `#fragment`.
 */
export function redirectCheck(): AstroIntegration {
  let redirects: AstroConfig['redirects'] = {};

  return {
    name: 'redirect-check',
    hooks: {
      'astro:config:done': ({ config }) => {
        redirects = config.redirects;
      },
      'astro:build:done': async ({ dir, pages, logger }) => {
        const problems: { fromUrl: string; heading: string; toUrl: string }[] = [];

        const fromUrls = new Set(Object.keys(redirects));
        const pagePaths = new Set(pages.map(({ pathname }) => `/${pathname}`));
        const idsByPagePath = new Map<string, Set<string>>();

        for (const [fromUrl, redirect] of Object.entries(redirects)) {
          const toUrl = typeof redirect === 'string' ? redirect : redirect.destination;
          const [path, fragment] = toUrl.split('#');
          const pagePath = path.replace(/\/?$/, '/');

          if (fromUrls.has(path.replace(/\/$/, ''))) {
            problems.push({ fromUrl, heading: 'Destination is itself a redirect', toUrl });
            continue;
          }

          if (!pagePaths.has(pagePath)) {
            problems.push({ fromUrl, heading: 'Destination does not exist', toUrl });
            continue;
          }

          if (fragment !== undefined) {
            let ids = idsByPagePath.get(pagePath);

            if (ids === undefined) {
              const html = await readFile(new URL(`.${pagePath}index.html`, dir), 'utf8');

              ids = new Set(html.matchAll(/\sid="([^"]+)"/g).map((m) => m[1]));

              idsByPagePath.set(pagePath, ids);
            }

            if (!ids.has(decodeURIComponent(fragment))) {
              problems.push({
                fromUrl,
                heading: 'Destination does not have a matching heading',
                toUrl,
              });
            }
          }
        }

        if (problems.length > 0) {
          problems.sort(
            (a, b) => a.heading.localeCompare(b.heading) || a.fromUrl.localeCompare(b.fromUrl),
          );

          const lines = ['Redirect check problems:'];

          for (const [index, { fromUrl, heading, toUrl }] of problems.entries()) {
            if (heading !== problems[index - 1]?.heading) {
              lines.push('', `${heading}:`);
            }

            lines.push(`  ${fromUrl} -> ${toUrl}`);
          }

          logger.error(`\n${lines.join('\n')}\n`);

          throw new Error('Redirect check failed (see above)');
        }

        logger.info(`Checked ${Object.keys(redirects).length} redirects`);
      },
    },
  };
}

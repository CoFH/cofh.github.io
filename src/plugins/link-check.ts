import type { AstroConfig, AstroIntegration } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_LISTED_SOURCES = 3;

/**
 * A build-time check that ensures every internal link and every redirect on the site leads to a
 * built page.
 *
 * Any of the following will cause the build to fail:
 * - a link to a page omits its trailing slash, or names its `index.html`;
 * - a link leads to a redirect instead of to the page it redirects to;
 * - a link leads to a page that does not exist;
 * - a link's `#fragment` does not match an element `id` on the page it leads to.
 */
export function linkCheck(): AstroIntegration {
  let config: AstroConfig;

  return {
    name: 'link-check',
    hooks: {
      'astro:config:done': (options) => {
        config = options.config;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const dirPath = fileURLToPath(dir);

        const urlPaths = new Set<string>();

        const redirectPaths = new Set(
          Object.keys(config.redirects).map((path) => path.replace(/\/?$/, '/')),
        );

        const siteOrigin = new URL(config.site!).origin;

        const links: { source: string; pathname: string; hash: string }[] = [];

        const idsByPagePath = new Map<string, Set<string>>();

        for (const entry of await readdir(dirPath, { recursive: true, withFileTypes: true })) {
          if (!entry.isFile()) {
            continue;
          }

          const file = join(entry.parentPath, entry.name);
          const urlPath = `/${relative(dirPath, file)}`.replace(/\/index\.html$/, '/');

          urlPaths.add(urlPath);

          if (!entry.name.endsWith('.html') || redirectPaths.has(urlPath)) {
            continue;
          }

          // Remove `<script>` elements, otherwise the placeholder links in the Pagefind result
          // template (`SearchBar.astro`) are reported as broken
          const html = (await readFile(file, 'utf8')).replace(/<script\b[\s\S]*?<\/script>/g, '');

          const base = new URL(urlPath, config.site);

          for (const match of html.matchAll(/\shref="([^"]*)"/g)) {
            const { origin, pathname, hash } = new URL(match[1], base);

            if (origin === siteOrigin) {
              links.push({ source: urlPath, pathname, hash });
            }
          }

          idsByPagePath.set(
            urlPath,
            new Set(html.matchAll(/\sid="([^"]+)"/g).map((match) => match[1])),
          );
        }

        for (const [fromUrl, redirect] of Object.entries(config.redirects)) {
          const href = typeof redirect === 'string' ? redirect : redirect.destination;

          const { pathname, hash } = new URL(href, new URL(fromUrl, config.site));

          links.push({ source: fromUrl, pathname, hash });
        }

        const problems: { heading: string; target: string; source: string }[] = [];

        for (const { source, pathname, hash } of links) {
          const path = decodeURIComponent(pathname);
          const pagePath = path.replace(/(\/index\.html|\/)?$/, '/');
          const fragment = decodeURIComponent(hash.slice(1));
          const target = pathname + hash;

          if (redirectPaths.has(pagePath)) {
            problems.push({
              heading: 'Link to a redirect',
              target,
              source,
            });
          } else if (path !== pagePath && idsByPagePath.has(pagePath)) {
            problems.push({
              heading: 'Link without trailing slash',
              target,
              source,
            });
          } else if (!urlPaths.has(path)) {
            problems.push({
              heading: 'Page does not exist',
              target,
              source,
            });
          } else if (fragment !== '' && !idsByPagePath.get(path)?.has(fragment)) {
            problems.push({
              heading: 'No element with a matching id',
              target,
              source,
            });
          }
        }

        if (problems.length > 0) {
          problems.sort(
            (a, b) =>
              a.heading.localeCompare(b.heading) ||
              a.target.localeCompare(b.target) ||
              a.source.localeCompare(b.source),
          );

          const lines = ['Link check problems:'];

          for (const [heading, headingProblems] of Map.groupBy(problems, (p) => p.heading)) {
            lines.push('', `${heading}:`);

            for (const [target, targetProblems] of Map.groupBy(headingProblems, (p) => p.target)) {
              const sources = [...new Set(targetProblems.map((p) => p.source))];

              lines.push(
                `  ${target}`,
                `    from ${sources.slice(0, MAX_LISTED_SOURCES).join(',\n    ')}`,
              );

              if (sources.length > MAX_LISTED_SOURCES) {
                lines.push(`    and ${sources.length - MAX_LISTED_SOURCES} more`);
              }
            }
          }

          logger.error(`\n${lines.join('\n')}\n`);

          throw new Error('Link check failed (see above)');
        }

        const redirectCount = Object.keys(config.redirects).length;

        logger.info(
          `Checked ${redirectCount} redirects and ${links.length - redirectCount} links on ${idsByPagePath.size} pages`,
        );
      },
    },
  };
}

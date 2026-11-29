import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPluginEntry = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

/**
 * Rewrites links between content pages that point at an .mdx file to the file's built URL. Linking
 * by file allows editors to autocomplete and follow the links.
 */
export const fileLinks: HastPluginEntry = ({ fileURL }) => {
  const rootDir = new URL('../../', import.meta.url);
  const contentDir = new URL('src/content/', rootDir);

  if (fileURL === undefined || !fileURL.href.startsWith(contentDir.href)) {
    return null;
  }

  return {
    name: 'file-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties.href;
        if (href === undefined || href.startsWith('#') || URL.canParse(href)) {
          return;
        }

        const isRootPath = href.startsWith('/src/');
        const isPageUrl = href.startsWith('/docs/') || href.startsWith('/faq/');
        if (href.startsWith('/') && !isRootPath && !isPageUrl) {
          return;
        }

        const { pathname, hash } = isRootPath
          ? new URL(href.slice(1), rootDir)
          : new URL(href, fileURL);

        if (pathname.startsWith(contentDir.pathname) && pathname.endsWith('.mdx')) {
          const id = pathname.slice(contentDir.pathname.length).replace(/(\/index)?\.mdx$/, '');
          ctx.setProperty(node, 'href', `/${id}/${hash}`);
        } else {
          throw new Error(`"${href}" does not link to an .mdx file in src/content`);
        }
      },
    },
  };
};

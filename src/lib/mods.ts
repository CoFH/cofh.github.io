import type { ImageMetadata } from 'astro';
import { type CollectionEntry, getCollection } from 'astro:content';

import { getDocsPageHref } from '../mods/define.ts';
import modList from '../mods/mod-list.ts';
import type {
  DocNav,
  DocNavItem,
  ModListMod,
  ModListSection,
  ModListVersion,
} from '../mods/types.ts';

export const currentVersion: ModListVersion = modList[0];

export function getModsHref(version: ModListVersion): string {
  return version === currentVersion ? '/mods/' : `/mods/${version.mc}/`;
}

export function getModOverviewHref(version: ModListVersion, mod: ModListMod): string {
  return `/docs/${version.mc}/${mod.slug}/`;
}

const logos = import.meta.glob<ImageMetadata>('../mods/*/*/images/logo.png', {
  eager: true,
  import: 'default',
});

export function getModLogo(version: ModListVersion, slug: string): ImageMetadata | undefined {
  return logos[`../mods/${version.mc}/${slug}/images/logo.png`];
}

export type ModDocs = { kind: 'link'; href: string } | { kind: 'wip' } | null;

export async function getModDocs(version: ModListVersion, mod: ModListMod): Promise<ModDocs> {
  if (mod.docs === 'wip') {
    return { kind: 'wip' };
  }

  if (mod.docs !== undefined) {
    return { kind: 'link', href: mod.docs };
  }

  const entries = await getCollection('docs');

  return entries.some((entry) => entry.id === `${version.mc}/${mod.slug}`)
    ? { kind: 'link', href: getModOverviewHref(version, mod) }
    : null;
}

export async function getDocsSections(version: ModListVersion): Promise<ModListSection[]> {
  const entries = await getCollection('docs');
  const ids = new Set(entries.map((entry) => entry.id));

  return version.sections
    .map((section) => ({
      ...section,
      mods: section.mods.filter((mod) => ids.has(`${version.mc}/${mod.slug}`)),
    }))
    .filter((section) => section.mods.length > 0);
}

const navboxes = import.meta.glob<DocNav>('../mods/*/*/navbox.ts', {
  eager: true,
  import: 'default',
});

export function getModNavbox(version: ModListVersion, slug: string): DocNav | undefined {
  return navboxes[`../mods/${version.mc}/${slug}/navbox.ts`];
}

function navboxIncludes(nav: DocNav, path: string, href: string): boolean {
  const groups = nav.sections.flatMap((section) => section.groups);
  const items: DocNavItem[] = [];

  for (const group of groups) {
    if (group.url !== undefined && getDocsPageHref(path, group.url) === href) {
      return true;
    }

    groups.push(...(group.groups ?? []));
    items.push(...(group.items ?? []));
  }

  for (const item of items) {
    const itemHref = item.url !== undefined ? getDocsPageHref(path, item.url) : item.item?.href;

    if (itemHref === href) {
      return true;
    }

    items.push(...(item.subitems ?? []));
  }

  return false;
}

export function isPartOfMod(
  version: ModListVersion,
  mod: ModListMod,
  page: CollectionEntry<'docs'>,
): boolean {
  const path = `${version.mc}/${mod.slug}`;
  const nav = getModNavbox(version, mod.slug);

  return page.id === path || (nav !== undefined && navboxIncludes(nav, path, `/docs/${page.id}/`));
}

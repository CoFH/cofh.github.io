import type { ImageMetadata } from 'astro';

import modList from './mod-list.ts';
import type {
  Fluid,
  FluidDefinition,
  FluidGroup,
  FluidGroupDefinition,
  Item,
  ItemDefinition,
  ItemGroup,
  ItemGroupDefinition,
  ModListVersion,
  Recipe,
  RecipeDefinition,
  RecipeType,
  RecipeTypeDefinition,
  Sound,
  SoundDefinition,
} from './types.ts';

function isAbsoluteUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}

function toKebabCase(key: string): string {
  return key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

function toWikiPage(name: string): string {
  return encodeURIComponent(name.replaceAll(' ', '_')).replaceAll("'", '%27');
}

export function getDocsPageHref(path: string, page: string): string {
  const [mc, slug] = path.split('/');

  const section = modList
    .find((version) => version.mc === mc)
    ?.sections.find((listSection) => listSection.mods.some((mod) => mod.slug === slug));

  return `/docs/${mc}/${section?.docsFolder ?? slug}/${page}`;
}

function getHref(
  path: string,
  key: string,
  name: string,
  url: string | null | undefined,
): string | undefined {
  if (url === null) {
    return undefined;
  }

  const wiki = path.endsWith('/minecraft');
  const page = url ?? (wiki ? toWikiPage(name) : `${toKebabCase(key)}/`);

  if (isAbsoluteUrl(page)) {
    return page;
  }

  return wiki ? `https://minecraft.wiki/w/${page}` : getDocsPageHref(path, page);
}

const images = import.meta.glob<ImageMetadata>('./*/*/images/*.{png,webp}', {
  eager: true,
  import: 'default',
});

export function findImage(path: string, name: string): ImageMetadata;
export function findImage(
  path: string,
  name: string,
  variant: 'icon' | 'navbox' | 'slot',
): ImageMetadata | undefined;
export function findImage(
  path: string,
  name: string,
  variant?: 'icon' | 'navbox' | 'slot',
): ImageMetadata | undefined {
  let filename = toKebabCase(name);
  if (variant !== undefined) {
    filename += `.${variant}`;
  }

  const imagePath = `${path}/images/${filename}`;

  const image = images[`./${imagePath}.png`] ?? images[`./${imagePath}.webp`];

  if (image === undefined && variant === undefined) {
    throw new Error(`No image for ${name} in ${path}: expected src/mods/${imagePath}.png or .webp`);
  }

  return image;
}

export function defineItems<const T extends Record<string, ItemDefinition>>(
  path: string,
  definitions: T,
): Record<keyof T, Item> {
  const items: Record<string, Item> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    items[key] = {
      name: definition.name,
      href: getHref(path, key, definition.name, definition.url),
      rarity: definition.rarity,
      image: findImage(path, key),
      iconImage: findImage(path, key, 'icon'),
      navboxImage: findImage(path, key, 'navbox'),
      slotImage: findImage(path, key, 'slot'),
      tooltip: definition.tooltip ?? [],
    };
  }

  return items as Record<keyof T, Item>;
}

export function defineItemGroups<const T extends Record<string, ItemGroupDefinition>>(
  path: string,
  definitions: T,
): Record<keyof T, ItemGroup> {
  const itemGroups: Record<string, ItemGroup> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    itemGroups[key] = {
      name: definition.name,
      href: getHref(path, key, definition.name, definition.url),
      prefix: definition.prefix,
      items: definition.items,
    };
  }

  return itemGroups as Record<keyof T, ItemGroup>;
}

export function defineFluids<const T extends Record<string, FluidDefinition>>(
  path: string,
  definitions: T,
): Record<keyof T, Fluid> {
  const fluids: Record<string, Fluid> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    fluids[key] = {
      name: definition.name,
      href: getHref(path, key, definition.name, definition.url),
      rarity: definition.rarity,
      image: findImage(path, key),
      iconImage: findImage(path, key, 'icon'),
      navboxImage: findImage(path, key, 'navbox'),
      tooltip: definition.tooltip ?? [],
    };
  }

  return fluids as Record<keyof T, Fluid>;
}

export function defineFluidGroups<const T extends Record<string, FluidGroupDefinition>>(
  path: string,
  definitions: T,
): Record<keyof T, FluidGroup> {
  const fluidGroups: Record<string, FluidGroup> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    fluidGroups[key] = {
      name: definition.name,
      href: getHref(path, key, definition.name, definition.url),
      prefix: definition.prefix,
      fluids: definition.fluids,
    };
  }

  return fluidGroups as Record<keyof T, FluidGroup>;
}

const soundImports = import.meta.glob<string>('./*/*/sounds/*.mp3', {
  eager: true,
  import: 'default',
});

export function defineSounds<const T extends Record<string, SoundDefinition>>(
  path: string,
  definitions: T,
): Record<keyof T, Sound> {
  const sounds: Record<string, Sound> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    const files: string[] = [];

    const filename = toKebabCase(key);

    const singleFile = soundImports[`./${path}/sounds/${filename}.mp3`];
    if (singleFile !== undefined) {
      files.push(singleFile);
    }

    for (let n = 1; ; n++) {
      const variantFile = soundImports[`./${path}/sounds/${filename}-${n}.mp3`];
      if (variantFile === undefined) {
        break;
      }

      files.push(variantFile);
    }

    if (files.length === 0) {
      throw new Error(
        `No sound for ${key} in ${path}: expected src/mods/${path}/sounds/${filename}.mp3 for a ` +
          'single sound, or -1.mp3, -2.mp3, etc. for multiple variants',
      );
    }

    sounds[key] = {
      plays: definition.plays,
      loop: definition.loop ?? false,
      files,
    };
  }

  return sounds as Record<keyof T, Sound>;
}

export function defineRecipeType(
  path: string | undefined,
  definition: RecipeTypeDefinition,
): RecipeType {
  let href = definition.url;

  if (!isAbsoluteUrl(href)) {
    if (path === undefined) {
      throw new Error(`Recipe type ${definition.name} has a relative URL but no path`);
    }

    href = getDocsPageHref(path, href);
  }

  return {
    name: definition.name,
    href,
    withEnergy: definition.withEnergy ?? false,
    allResultsBold: definition.allResultsBold ?? false,
    component: definition.component,
  };
}

type RecipeDefinitions = Record<string, RecipeDefinition | Record<string, RecipeDefinition>>;

type Recipes<T extends RecipeDefinitions> = {
  [K in keyof T]: T[K] extends RecipeDefinition ? Recipe : Record<keyof T[K], Recipe>;
};

export function defineRecipes<const T extends RecipeDefinitions>(
  type: RecipeType,
  definitions: T,
): Recipes<T> {
  const recipes: Record<string, Recipe | Record<string, Recipe>> = {};

  for (const [key, definition] of Object.entries(definitions)) {
    if ('inputs' in definition && Array.isArray(definition.inputs)) {
      recipes[key] = { ...(definition as RecipeDefinition), type };
    } else {
      const group: Record<string, Recipe> = {};

      for (const [name, recipe] of Object.entries(definition as Record<string, RecipeDefinition>)) {
        group[name] = { ...recipe, type };
      }

      recipes[key] = group;
    }
  }

  return recipes as Recipes<T>;
}

export function defineModList(versions: ModListVersion[]): ModListVersion[] {
  for (const version of versions) {
    const mods = version.sections.flatMap((section) => section.mods);
    const slugs = new Set(mods.map((mod) => mod.slug));

    for (const mod of mods) {
      for (const required of mod.requires ?? []) {
        if (!slugs.has(required)) {
          throw new Error(
            `Mod list ${version.mc}: ${mod.slug} requires ${required}, which isn't a ${version.mc} mod.`,
          );
        }
      }
    }
  }

  return versions;
}

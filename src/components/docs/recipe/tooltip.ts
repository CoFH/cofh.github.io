import type { Rarity, RecipePotionVersion, TooltipEntry } from '../../../mods/types.ts';
import { getRecipePotionTooltipLine } from './potion.ts';

export type RecipeTooltipLine = {
  text: string;
  style?: 'aqua' | 'blue' | 'light-purple' | 'red' | 'yellow';
};

const RARITY_STYLES: Record<Rarity, RecipeTooltipLine['style']> = {
  uncommon: 'yellow',
  rare: 'aqua',
  epic: 'light-purple',
};

export function getRecipeTooltipLines(
  name: string,
  rarity: Rarity | undefined,
  tooltip: TooltipEntry[],
  potionVersion: RecipePotionVersion | undefined,
): RecipeTooltipLine[] {
  const lines: RecipeTooltipLine[] = [
    {
      text: name,
      style: rarity !== undefined ? RARITY_STYLES[rarity] : undefined,
    },
  ];

  for (const entry of tooltip) {
    lines.push(
      typeof entry === 'string'
        ? { text: entry }
        : getRecipePotionTooltipLine(entry, potionVersion),
    );
  }

  return lines;
}

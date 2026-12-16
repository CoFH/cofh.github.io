import type { RecipePotionVersion, TooltipEntry } from '../../../mods/types.ts';
import { getRecipePotionTooltipLine } from './potion.ts';

export type RecipeTooltipLine = { text: string; style?: 'blue' | 'red' };

export function getRecipeTooltipLines(
  name: string,
  tooltip: TooltipEntry[],
  potionVersion: RecipePotionVersion | undefined,
): RecipeTooltipLine[] {
  const lines: RecipeTooltipLine[] = [{ text: name }];

  for (const entry of tooltip) {
    lines.push(
      typeof entry === 'string'
        ? { text: entry }
        : getRecipePotionTooltipLine(entry, potionVersion),
    );
  }

  return lines;
}

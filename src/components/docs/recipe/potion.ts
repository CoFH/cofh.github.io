import type { Potion, RecipePotionVersion, TooltipEntry } from '../../../mods/types.ts';
import type { RecipeTooltipLine } from './tooltip.ts';

const NUMERALS = [undefined, 'II', 'III', 'IV'];

export function getRecipePotionLabel(
  name: string,
  { level = 1, extended = false }: RecipePotionVersion,
): string {
  return [extended ? 'Extended' : undefined, name, NUMERALS[level - 1]]
    .filter((part) => part !== undefined)
    .join(' ');
}

export function getRecipePotionTooltipLine(
  entry: Exclude<TooltipEntry, string>,
  { level = 1, extended = false }: RecipePotionVersion = {},
): RecipeTooltipLine {
  const { potion, durationFactor } =
    'potion' in entry ? entry : { potion: entry, durationFactor: 1 };

  const duration = getDuration(potion, level, extended);

  let text = getRecipePotionLabel(potion.effect, { level });
  if (duration > 20) {
    text += ` (${formatDuration(Math.floor(duration * durationFactor))})`;
  }

  return { text, style: potion.negative ? 'red' : 'blue' };
}

function getDuration(
  potion: Potion,
  level: NonNullable<RecipePotionVersion['level']>,
  extended: boolean,
): number {
  const levelPrefix = extended ? 'extendedLevel' : 'level';
  const key = level !== 1 ? (`${levelPrefix}${level}` as const) : extended ? 'extended' : 'base';

  const duration = potion.duration[key];
  if (duration === undefined) {
    throw new Error(`${potion.effect} has no ${key} duration`);
  }

  return duration;
}

function formatDuration(ticks: number): string {
  const seconds = Math.floor(ticks / 20);

  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

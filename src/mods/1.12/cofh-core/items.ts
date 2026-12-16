import { defineItems } from '../../define.ts';
import cofhPotions from './potions.ts';

export default defineItems('1.12/cofh-core', {
  arrowOfAbsorption: {
    name: 'Arrow of Absorption',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.absorption, durationFactor: 0.125 }],
  },
  arrowOfDecay: {
    name: 'Arrow of Decay',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.decay, durationFactor: 0.125 }],
  },
  arrowOfHaste: {
    name: 'Arrow of Haste',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.haste, durationFactor: 0.125 }],
  },
  arrowOfLevitation: {
    name: 'Arrow of Levitation',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.levitation, durationFactor: 0.125 }],
  },
  arrowOfLuck: {
    name: 'Arrow of Luck',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.luck, durationFactor: 0.125 }],
  },
  arrowOfMisfortune: {
    name: 'Arrow of Misfortune',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.misfortune, durationFactor: 0.125 }],
  },
  arrowOfResistance: {
    name: 'Arrow of Resistance',
    url: 'https://minecraft.wiki/w/Tipped_Arrow',
    tooltip: [{ potion: cofhPotions.resistance, durationFactor: 0.125 }],
  },
  lingeringPotionOfAbsorption: {
    name: 'Lingering Potion of Absorption',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.absorption, durationFactor: 0.25 }],
  },
  lingeringPotionOfDecay: {
    name: 'Lingering Potion of Decay',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.decay, durationFactor: 0.25 }],
  },
  lingeringPotionOfHaste: {
    name: 'Lingering Potion of Haste',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.haste, durationFactor: 0.25 }],
  },
  lingeringPotionOfLevitation: {
    name: 'Lingering Potion of Levitation',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.levitation, durationFactor: 0.25 }],
  },
  lingeringPotionOfLuck: {
    name: 'Lingering Potion of Luck',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.luck, durationFactor: 0.25 }],
  },
  lingeringPotionOfMisfortune: {
    name: 'Lingering Potion of Misfortune',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.misfortune, durationFactor: 0.25 }],
  },
  lingeringPotionOfResistance: {
    name: 'Lingering Potion of Resistance',
    url: 'potions/',
    tooltip: [{ potion: cofhPotions.resistance, durationFactor: 0.25 }],
  },
  potionOfAbsorption: {
    name: 'Potion of Absorption',
    url: 'potions/',
    tooltip: [cofhPotions.absorption],
  },
  potionOfDecay: {
    name: 'Potion of Decay',
    url: 'potions/',
    tooltip: [cofhPotions.decay],
  },
  potionOfHaste: {
    name: 'Potion of Haste',
    url: 'potions/',
    tooltip: [cofhPotions.haste],
  },
  potionOfLevitation: {
    name: 'Potion of Levitation',
    url: 'potions/',
    tooltip: [cofhPotions.levitation],
  },
  potionOfLuck: {
    name: 'Potion of Luck',
    url: 'potions/',
    tooltip: [cofhPotions.luck],
  },
  potionOfMisfortune: {
    name: 'Potion of Misfortune',
    url: 'potions/',
    tooltip: [cofhPotions.misfortune],
  },
  potionOfResistance: {
    name: 'Potion of Resistance',
    url: 'potions/',
    tooltip: [cofhPotions.resistance],
  },
  splashPotionOfAbsorption: {
    name: 'Splash Potion of Absorption',
    url: 'potions/',
    tooltip: [cofhPotions.absorption],
  },
  splashPotionOfDecay: {
    name: 'Splash Potion of Decay',
    url: 'potions/',
    tooltip: [cofhPotions.decay],
  },
  splashPotionOfHaste: {
    name: 'Splash Potion of Haste',
    url: 'potions/',
    tooltip: [cofhPotions.haste],
  },
  splashPotionOfLevitation: {
    name: 'Splash Potion of Levitation',
    url: 'potions/',
    tooltip: [cofhPotions.levitation],
  },
  splashPotionOfLuck: {
    name: 'Splash Potion of Luck',
    url: 'potions/',
    tooltip: [cofhPotions.luck],
  },
  splashPotionOfMisfortune: {
    name: 'Splash Potion of Misfortune',
    url: 'potions/',
    tooltip: [cofhPotions.misfortune],
  },
  splashPotionOfResistance: {
    name: 'Splash Potion of Resistance',
    url: 'potions/',
    tooltip: [cofhPotions.resistance],
  },
});

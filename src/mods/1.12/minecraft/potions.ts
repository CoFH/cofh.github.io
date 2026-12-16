import type { Potion } from '../../types.ts';

export default {
  fireResistance: {
    effect: 'Fire Resistance',
    duration: {
      base: 3_600,
      extended: 9_600,
    },
  },
  harming: {
    effect: 'Instant Damage',
    negative: true,
    duration: {
      base: 1,
      level2: 1,
      level3: 1,
      level4: 1,
    },
  },
  healing: {
    effect: 'Instant Health',
    duration: {
      base: 1,
      level2: 1,
      level3: 1,
      level4: 1,
    },
  },
  invisibility: {
    effect: 'Invisibility',
    duration: {
      base: 3_600,
      extended: 9_600,
    },
  },
  leaping: {
    effect: 'Jump Boost',
    duration: {
      base: 3_600,
      level2: 1_800,
      level3: 900,
      level4: 720,
      extended: 9_600,
      extendedLevel2: 3_200,
      extendedLevel3: 2_400,
    },
  },
  nightVision: {
    effect: 'Night Vision',
    duration: {
      base: 3_600,
      extended: 9_600,
    },
  },
  poison: {
    effect: 'Poison',
    negative: true,
    duration: {
      base: 900,
      level2: 432,
      level3: 225,
      level4: 180,
      extended: 1_800,
      extendedLevel2: 600,
      extendedLevel3: 450,
    },
  },
  regeneration: {
    effect: 'Regeneration',
    duration: {
      base: 900,
      level2: 450,
      level3: 225,
      level4: 180,
      extended: 1_800,
      extendedLevel2: 600,
      extendedLevel3: 450,
    },
  },
  slowness: {
    effect: 'Slowness',
    negative: true,
    duration: {
      base: 1_800,
      extended: 4_800,
    },
  },
  strength: {
    effect: 'Strength',
    duration: {
      base: 3_600,
      level2: 1_800,
      level3: 900,
      level4: 720,
      extended: 9_600,
      extendedLevel2: 3_200,
      extendedLevel3: 2_400,
    },
  },
  swiftness: {
    effect: 'Speed',
    duration: {
      base: 3_600,
      level2: 1_800,
      level3: 900,
      level4: 720,
      extended: 9_600,
      extendedLevel2: 3_200,
      extendedLevel3: 2_400,
    },
  },
  waterBreathing: {
    effect: 'Water Breathing',
    duration: {
      base: 3_600,
      extended: 9_600,
    },
  },
  weakness: {
    effect: 'Weakness',
    negative: true,
    duration: {
      base: 1_800,
      extended: 4_800,
    },
  },
} satisfies Record<string, Potion>;

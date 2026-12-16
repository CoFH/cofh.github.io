import type { Potion } from '../../types.ts';

export default {
  absorption: {
    effect: 'Absorption',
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
  decay: {
    effect: 'Wither',
    negative: true,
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
  haste: {
    effect: 'Haste',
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
  levitation: {
    effect: 'Levitation',
    negative: true,
    duration: {
      base: 3_600,
      extended: 9_600,
    },
  },
  luck: {
    effect: 'Luck',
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
  misfortune: {
    effect: 'Bad Luck',
    negative: true,
    duration: {
      base: 1_800,
      level2: 900,
      level3: 450,
      level4: 360,
      extended: 4_800,
      extendedLevel2: 1_600,
      extendedLevel3: 1_200,
    },
  },
  resistance: {
    effect: 'Resistance',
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
} satisfies Record<string, Potion>;

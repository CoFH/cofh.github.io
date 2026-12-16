import { brewing } from '../../../common-recipe-types.ts';
import { defineRecipes } from '../../../define.ts';
import cofh from '../../cofh-core/items.ts';
import mc from '../../minecraft/items.ts';
import tf from '../items.ts';

export default defineRecipes(brewing, {
  potionOfAbsorption: {
    base: {
      inputs: [{ item: mc.awkwardPotion }, { item: tf.blizzPowder }],
      outputs: [{ item: cofh.potionOfAbsorption }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfAbsorption }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfAbsorption, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfAbsorption }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfAbsorption, potion: { level: 2 } }],
    },
  },
  potionOfDecay: {
    base: {
      inputs: [{ item: mc.potionOfRegeneration }, { item: mc.fermentedSpiderEye }],
      outputs: [{ item: cofh.potionOfDecay }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfDecay }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfDecay, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfDecay }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfDecay, potion: { level: 2 } }],
    },
  },
  potionOfHaste: {
    base: {
      inputs: [{ item: mc.awkwardPotion }, { item: tf.basalzPowder }],
      outputs: [{ item: cofh.potionOfHaste }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfHaste }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfHaste, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfHaste }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfHaste, potion: { level: 2 } }],
    },
  },
  potionOfLevitation: {
    base: {
      inputs: [{ item: mc.awkwardPotion }, { item: tf.blitzPowder }],
      outputs: [{ item: cofh.potionOfLevitation }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfLevitation }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfLevitation, potion: { extended: true } }],
    },
  },
  potionOfLuck: {
    base: {
      inputs: [{ item: mc.awkwardPotion }, { item: mc.emerald }],
      outputs: [{ item: cofh.potionOfLuck }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfLuck }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfLuck, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfLuck }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfLuck, potion: { level: 2 } }],
    },
  },
  potionOfMisfortune: {
    base: {
      inputs: [{ item: cofh.potionOfLuck }, { item: mc.fermentedSpiderEye }],
      outputs: [{ item: cofh.potionOfMisfortune }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfMisfortune }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfMisfortune, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfMisfortune }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfMisfortune, potion: { level: 2 } }],
    },
  },
  potionOfResistance: {
    base: {
      inputs: [{ item: mc.awkwardPotion }, { item: tf.pulverizedObsidian }],
      outputs: [{ item: cofh.potionOfResistance }],
    },
    extended: {
      inputs: [{ item: cofh.potionOfResistance }, { item: mc.redstone }],
      outputs: [{ item: cofh.potionOfResistance, potion: { extended: true } }],
    },
    level2: {
      inputs: [{ item: cofh.potionOfResistance }, { item: mc.glowstoneDust }],
      outputs: [{ item: cofh.potionOfResistance, potion: { level: 2 } }],
    },
  },
});

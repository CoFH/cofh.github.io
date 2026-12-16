import Brewer from '../components/recipe/Brewer.astro';
import { defineRecipeType, defineRecipes } from '../../../define.ts';
import mcFluids from '../../minecraft/fluids.ts';
import mcItemGroups from '../../minecraft/item-groups.ts';
import mc from '../../minecraft/items.ts';
import tfFluidGroups from '../../thermal-foundation/fluid-groups.ts';
import tfFluids from '../../thermal-foundation/fluids.ts';
import tfItemGroups from '../../thermal-foundation/item-groups.ts';
import tf from '../../thermal-foundation/items.ts';

export const brewer = defineRecipeType('1.12/thermal-expansion', {
  name: 'Alchemical Imbuer',
  url: 'alchemical-imbuer/',
  withEnergy: true,
  component: Brewer,
});

export default defineRecipes(brewer, {
  awkwardPotion: {
    inputs: [{ fluid: mcFluids.water, amount: 500 }, { item: mc.netherWart }],
    outputs: [{ fluid: tfFluids.awkwardPotion, amount: 500 }],
    energy: 4_800,
  },
  corruptedPotions: {
    inputs: [
      { fluidGroup: tfFluidGroups.corruptiblePotion, amount: 500 },
      { item: mc.fermentedSpiderEye },
    ],
    outputs: [{ fluidGroup: tfFluidGroups.corruptedPotion, amount: 500 }],
    energy: 4_800,
  },
  extendedPotions: {
    inputs: [{ fluidGroup: tfFluidGroups.extendablePotion, amount: 500 }, { item: mc.redstone }],
    outputs: [
      { fluidGroup: tfFluidGroups.extendablePotion, amount: 500, potion: { extended: true } },
    ],
    energy: 4_800,
  },
  level2Potions: {
    inputs: [
      { fluidGroup: tfFluidGroups.strengthenablePotion, amount: 500 },
      { item: mc.glowstoneDust },
    ],
    outputs: [
      { fluidGroup: tfFluidGroups.strengthenablePotion, amount: 500, potion: { level: 2 } },
    ],
    energy: 4_800,
  },
  lingeringPotions: {
    inputs: [{ fluidGroup: tfFluidGroups.splashPotion, amount: 500 }, { item: mc.dragonsBreath }],
    outputs: [{ fluidGroup: tfFluidGroups.lingeringPotion, amount: 500 }],
    energy: 4_800,
  },
  mundanePotions: {
    inputs: [
      { fluid: mcFluids.water, amount: 500 },
      { itemGroup: mcItemGroups.mundanePotionIngredient },
    ],
    outputs: [{ fluid: tfFluids.mundanePotion, amount: 500 }],
    energy: 4_800,
  },
  potionOfAbsorption: {
    base: {
      inputs: [{ fluid: tfFluids.awkwardPotion, amount: 500 }, { item: tf.blizzPowder }],
      outputs: [{ fluid: tfFluids.potionOfAbsorption, amount: 500 }],
      energy: 4_800,
    },
    extended: {
      inputs: [{ fluid: tfFluids.potionOfAbsorption, amount: 500 }, { item: mc.redstone }],
      outputs: [{ fluid: tfFluids.potionOfAbsorption, amount: 500, potion: { extended: true } }],
      energy: 4_800,
    },
    level2: {
      inputs: [{ fluid: tfFluids.potionOfAbsorption, amount: 500 }, { item: mc.glowstoneDust }],
      outputs: [{ fluid: tfFluids.potionOfAbsorption, amount: 500, potion: { level: 2 } }],
      energy: 4_800,
    },
  },
  potionOfHaste: {
    base: {
      inputs: [{ fluid: tfFluids.awkwardPotion, amount: 500 }, { item: tf.basalzPowder }],
      outputs: [{ fluid: tfFluids.potionOfHaste, amount: 500 }],
      energy: 4_800,
    },
    extended: {
      inputs: [{ fluid: tfFluids.potionOfHaste, amount: 500 }, { item: mc.redstone }],
      outputs: [{ fluid: tfFluids.potionOfHaste, amount: 500, potion: { extended: true } }],
      energy: 4_800,
    },
    level2: {
      inputs: [{ fluid: tfFluids.potionOfHaste, amount: 500 }, { item: mc.glowstoneDust }],
      outputs: [{ fluid: tfFluids.potionOfHaste, amount: 500, potion: { level: 2 } }],
      energy: 4_800,
    },
  },
  potionOfLevitation: {
    base: {
      inputs: [{ fluid: tfFluids.awkwardPotion, amount: 500 }, { item: tf.blitzPowder }],
      outputs: [{ fluid: tfFluids.potionOfLevitation, amount: 500 }],
      energy: 4_800,
    },
    extended: {
      inputs: [{ fluid: tfFluids.potionOfLevitation, amount: 500 }, { item: mc.redstone }],
      outputs: [{ fluid: tfFluids.potionOfLevitation, amount: 500, potion: { extended: true } }],
      energy: 4_800,
    },
  },
  potionOfResistance: {
    base: {
      inputs: [{ fluid: tfFluids.awkwardPotion, amount: 500 }, { item: tf.pulverizedObsidian }],
      outputs: [{ fluid: tfFluids.potionOfResistance, amount: 500 }],
      energy: 4_800,
    },
    extended: {
      inputs: [{ fluid: tfFluids.potionOfResistance, amount: 500 }, { item: mc.redstone }],
      outputs: [{ fluid: tfFluids.potionOfResistance, amount: 500, potion: { extended: true } }],
      energy: 4_800,
    },
    level2: {
      inputs: [{ fluid: tfFluids.potionOfResistance, amount: 500 }, { item: mc.glowstoneDust }],
      outputs: [{ fluid: tfFluids.potionOfResistance, amount: 500, potion: { level: 2 } }],
      energy: 4_800,
    },
  },
  potions: {
    inputs: [
      { fluid: tfFluids.awkwardPotion, amount: 500 },
      { itemGroup: tfItemGroups.brewablePotionIngredient },
    ],
    outputs: [{ fluidGroup: tfFluidGroups.brewablePotion, amount: 500 }],
    energy: 4_800,
  },
  splashPotions: {
    inputs: [{ fluidGroup: tfFluidGroups.splashablePotion, amount: 500 }, { item: mc.gunpowder }],
    outputs: [{ fluidGroup: tfFluidGroups.splashPotion, amount: 500 }],
    energy: 4_800,
  },
  thickPotion: {
    inputs: [{ fluid: mcFluids.water, amount: 500 }, { item: mc.glowstoneDust }],
    outputs: [{ fluid: tfFluids.thickPotion, amount: 500 }],
    energy: 4_800,
  },
});

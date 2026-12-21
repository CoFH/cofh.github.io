import Insolator from '../components/recipe/Insolator.astro';
import { defineRecipeType, defineRecipes } from '../../../define.ts';
import mcFluids from '../../minecraft/fluids.ts';
import mcItemGroups from '../../minecraft/item-groups.ts';
import tf from '../../thermal-foundation/items.ts';

export const insolatorTree = defineRecipeType('1.12/thermal-expansion', {
  name: 'Sapling Infuser',
  url: 'augment-sapling-infuser/',
  withEnergy: true,
  component: Insolator,
});

export default defineRecipes(insolatorTree, {
  phytoGro: {
    wood: {
      inputs: [
        { item: tf.phytoGro },
        { itemGroup: mcItemGroups.sapling },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { itemGroup: mcItemGroups.wood, amount: 6 },
        { itemGroup: mcItemGroups.sapling, chance: 100 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
  },
  richPhytoGro: {
    wood: {
      inputs: [
        { item: tf.richPhytoGro },
        { itemGroup: mcItemGroups.sapling },
        { fluid: mcFluids.water, amount: 3_600 },
      ],
      outputs: [
        { itemGroup: mcItemGroups.wood, amount: 12 },
        { itemGroup: mcItemGroups.sapling, chance: 125 },
      ],
      amountSuffix: true,
      energy: 14_400,
    },
  },
  fluxedPhytoGro: {
    wood: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { itemGroup: mcItemGroups.sapling },
        { fluid: mcFluids.water, amount: 4_800 },
      ],
      outputs: [
        { itemGroup: mcItemGroups.wood, amount: 18 },
        { itemGroup: mcItemGroups.sapling, chance: 150 },
      ],
      amountSuffix: true,
      energy: 19_200,
    },
  },
});

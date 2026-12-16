import Refinery from '../components/recipe/Refinery.astro';
import { defineRecipeType, defineRecipes } from '../../../define.ts';
import tfFluidGroups from '../../thermal-foundation/fluid-groups.ts';

export const refineryPotion = defineRecipeType('1.12/thermal-expansion', {
  name: 'Alchemical Retort',
  url: 'augment-alchemical-retort/',
  withEnergy: true,
  component: Refinery,
});

export default defineRecipes(refineryPotion, {
  extendedLevel2Potions: {
    inputs: [
      {
        fluidGroup: tfFluidGroups.extendableStrengthenablePotion,
        amount: 250,
        potion: { extended: true },
      },
    ],
    outputs: [
      {
        fluidGroup: tfFluidGroups.extendableStrengthenablePotion,
        amount: 200,
        potion: { level: 2, extended: true },
      },
    ],
    energy: 2_500,
  },
  extendedLevel3Potions: {
    inputs: [
      {
        fluidGroup: tfFluidGroups.extendableStrengthenablePotion,
        amount: 200,
        potion: { level: 2, extended: true },
      },
    ],
    outputs: [
      {
        fluidGroup: tfFluidGroups.extendableStrengthenablePotion,
        amount: 150,
        potion: { level: 3, extended: true },
      },
    ],
    energy: 2_500,
  },
  level3Potions: {
    inputs: [
      {
        fluidGroup: tfFluidGroups.strengthenablePotion,
        amount: 250,
        potion: { level: 2 },
      },
    ],
    outputs: [
      {
        fluidGroup: tfFluidGroups.strengthenablePotion,
        amount: 200,
        potion: { level: 3 },
      },
    ],
    energy: 2_500,
  },
  level4Potions: {
    inputs: [
      {
        fluidGroup: tfFluidGroups.strengthenablePotion,
        amount: 200,
        potion: { level: 3 },
      },
    ],
    outputs: [
      {
        fluidGroup: tfFluidGroups.strengthenablePotion,
        amount: 150,
        potion: { level: 4 },
      },
    ],
    energy: 2_500,
  },
});

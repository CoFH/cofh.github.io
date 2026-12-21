import Insolator from '../components/recipe/Insolator.astro';
import { defineRecipeType, defineRecipes } from '../../../define.ts';
import mcFluids from '../../minecraft/fluids.ts';
import mcItemGroups from '../../minecraft/item-groups.ts';
import mc from '../../minecraft/items.ts';
import tf from '../../thermal-foundation/items.ts';

export const insolator = defineRecipeType('1.12/thermal-expansion', {
  name: 'Phytogenic Insolator',
  url: 'phytogenic-insolator/',
  withEnergy: true,
  component: Insolator,
});

export default defineRecipes(insolator, {
  phytoGro: {
    beetroot: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.beetrootSeeds },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [
        { item: mc.beetroot, amount: 2 },
        { item: mc.beetrootSeeds, chance: 110 },
      ],
      amountSuffix: true,
      energy: 4_800,
    },
    cactus: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.cactus },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.cactus, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    carrot: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.carrot },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.carrot, amount: 3 }],
      amountSuffix: true,
      energy: 4_800,
    },
    chorusFruit: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.chorusFlower },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [
        { item: mc.chorusFruit, amount: 2 },
        { item: mc.chorusFlower, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_800,
    },
    cocoaBeans: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.cocoaBeans },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.cocoaBeans, amount: 3 }],
      amountSuffix: true,
      energy: 4_800,
    },
    flower: {
      inputs: [
        { item: tf.phytoGro },
        { itemGroup: mcItemGroups.flower },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ itemGroup: mcItemGroups.flower, amount: 3 }],
      amountSuffix: true,
      energy: 4_800,
    },
    lilyPad: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.lilyPad },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.lilyPad, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    melon: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.melonSeeds },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.melon }, { item: mc.melonSeeds, chance: 100 }],
      amountSuffix: true,
      energy: 4_800,
    },
    mushroom: {
      inputs: [
        { item: tf.phytoGro },
        { itemGroup: mcItemGroups.mushroom },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ itemGroup: mcItemGroups.mushroom, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    netherWart: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.netherWart },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.netherWart, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    potato: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.potato },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [
        { item: mc.potato, amount: 3 },
        { item: mc.poisonousPotato, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_800,
    },
    pumpkin: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.pumpkinSeeds },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.pumpkin }, { item: mc.pumpkinSeeds, chance: 100 }],
      amountSuffix: true,
      energy: 4_800,
    },
    sugarCanes: {
      inputs: [
        { item: tf.phytoGro },
        { item: mc.sugarCanes },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ item: mc.sugarCanes, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    tallFlower: {
      inputs: [
        { item: tf.phytoGro },
        { itemGroup: mcItemGroups.tallFlower },
        { fluid: mcFluids.water, amount: 1_200 },
      ],
      outputs: [{ itemGroup: mcItemGroups.tallFlower, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    vines: {
      inputs: [{ item: tf.phytoGro }, { item: mc.vines }, { fluid: mcFluids.water, amount: 1_200 }],
      outputs: [{ item: mc.vines, amount: 2 }],
      amountSuffix: true,
      energy: 4_800,
    },
    wheat: {
      inputs: [{ item: tf.phytoGro }, { item: mc.seeds }, { fluid: mcFluids.water, amount: 1_200 }],
      outputs: [
        { item: mc.wheat, amount: 2 },
        { item: mc.seeds, chance: 110 },
      ],
      amountSuffix: true,
      energy: 4_800,
    },
  },
  richPhytoGro: {
    beetroot: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.beetrootSeeds },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.beetroot, amount: 4 },
        { item: mc.beetrootSeeds, chance: 125 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
    cactus: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.cactus },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.cactus, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    carrot: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.carrot },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.carrot, amount: 6 }],
      amountSuffix: true,
      energy: 7_200,
    },
    chorusFruit: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.chorusFlower },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.chorusFruit, amount: 4 },
        { item: mc.chorusFlower, chance: 125 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
    cocoaBeans: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.cocoaBeans },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.cocoaBeans, amount: 6 }],
      amountSuffix: true,
      energy: 7_200,
    },
    flower: {
      inputs: [
        { item: tf.richPhytoGro },
        { itemGroup: mcItemGroups.flower },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ itemGroup: mcItemGroups.flower, amount: 6 }],
      amountSuffix: true,
      energy: 7_200,
    },
    lilyPad: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.lilyPad },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.lilyPad, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    melon: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.melonSeeds },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.melon, amount: 2 },
        { item: mc.melonSeeds, chance: 125 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
    mushroom: {
      inputs: [
        { item: tf.richPhytoGro },
        { itemGroup: mcItemGroups.mushroom },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ itemGroup: mcItemGroups.mushroom, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    netherWart: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.netherWart },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.netherWart, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    potato: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.potato },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.potato, amount: 6 },
        { item: mc.poisonousPotato, chance: 10 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
    pumpkin: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.pumpkinSeeds },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.pumpkin, amount: 2 },
        { item: mc.pumpkinSeeds, chance: 125 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
    sugarCanes: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.sugarCanes },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.sugarCanes, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    tallFlower: {
      inputs: [
        { item: tf.richPhytoGro },
        { itemGroup: mcItemGroups.tallFlower },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ itemGroup: mcItemGroups.tallFlower, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    vines: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.vines },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [{ item: mc.vines, amount: 4 }],
      amountSuffix: true,
      energy: 7_200,
    },
    wheat: {
      inputs: [
        { item: tf.richPhytoGro },
        { item: mc.seeds },
        { fluid: mcFluids.water, amount: 1_800 },
      ],
      outputs: [
        { item: mc.wheat, amount: 4 },
        { item: mc.seeds, chance: 125 },
      ],
      amountSuffix: true,
      energy: 7_200,
    },
  },
  fluxedPhytoGro: {
    beetroot: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.beetrootSeeds },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.beetroot, amount: 6 },
        { item: mc.beetrootSeeds, chance: 150 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
    cactus: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.cactus },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.cactus, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    carrot: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.carrot },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.carrot, amount: 9 }],
      amountSuffix: true,
      energy: 9_600,
    },
    chorusFruit: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.chorusFlower },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.chorusFruit, amount: 6 },
        { item: mc.chorusFlower, chance: 150 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
    cocoaBeans: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.cocoaBeans },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.cocoaBeans, amount: 9 }],
      amountSuffix: true,
      energy: 9_600,
    },
    flower: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { itemGroup: mcItemGroups.flower },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ itemGroup: mcItemGroups.flower, amount: 9 }],
      amountSuffix: true,
      energy: 9_600,
    },
    lilyPad: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.lilyPad },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.lilyPad, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    melon: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.melonSeeds },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.melon, amount: 3 },
        { item: mc.melonSeeds, chance: 150 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
    mushroom: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { itemGroup: mcItemGroups.mushroom },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ itemGroup: mcItemGroups.mushroom, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    netherWart: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.netherWart },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.netherWart, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    potato: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.potato },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.potato, amount: 9 },
        { item: mc.poisonousPotato, chance: 15 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
    pumpkin: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.pumpkinSeeds },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.pumpkin, amount: 3 },
        { item: mc.pumpkinSeeds, chance: 150 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
    sugarCanes: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.sugarCanes },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.sugarCanes, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    tallFlower: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { itemGroup: mcItemGroups.tallFlower },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ itemGroup: mcItemGroups.tallFlower, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    vines: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.vines },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [{ item: mc.vines, amount: 6 }],
      amountSuffix: true,
      energy: 9_600,
    },
    wheat: {
      inputs: [
        { item: tf.fluxedPhytoGro },
        { item: mc.seeds },
        { fluid: mcFluids.water, amount: 2_400 },
      ],
      outputs: [
        { item: mc.wheat, amount: 6 },
        { item: mc.seeds, chance: 150 },
      ],
      amountSuffix: true,
      energy: 9_600,
    },
  },
});

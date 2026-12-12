import { smelting } from '../../../common-recipe-types.ts';
import { defineRecipes } from '../../../define.ts';
import mc from '../../minecraft/items.ts';
import tf from '../items.ts';

export default defineRecipes(smelting, {
  aluminumIngotFromDust: {
    inputs: [{ item: tf.pulverizedAluminum }],
    outputs: [{ item: tf.aluminumIngot }],
    xp: 0.6,
  },
  bronzeIngotFromDust: {
    inputs: [{ item: tf.bronzeBlend }],
    outputs: [{ item: tf.bronzeIngot }],
  },
  charcoalFromSawdust: {
    inputs: [{ item: tf.compressedSawdust }],
    outputs: [{ item: mc.charcoal }],
    xp: 0.15,
  },
  constantanIngotFromDust: {
    inputs: [{ item: tf.constantanBlend }],
    outputs: [{ item: tf.constantanIngot }],
  },
  copperIngotFromDust: {
    inputs: [{ item: tf.pulverizedCopper }],
    outputs: [{ item: tf.copperIngot }],
    xp: 0.6,
  },
  electrumIngotFromDust: {
    inputs: [{ item: tf.electrumBlend }],
    outputs: [{ item: tf.electrumIngot }],
  },
  goldIngotFromDust: {
    inputs: [{ item: tf.pulverizedGold }],
    outputs: [{ item: mc.goldIngot }],
    xp: 1,
  },
  invarIngotFromDust: {
    inputs: [{ item: tf.invarBlend }],
    outputs: [{ item: tf.invarIngot }],
  },
  iridiumIngotFromDust: {
    inputs: [{ item: tf.pulverizedIridium }],
    outputs: [{ item: tf.iridiumIngot }],
    xp: 1.2,
  },
  ironIngotFromDust: {
    inputs: [{ item: tf.pulverizedIron }],
    outputs: [{ item: mc.ironIngot }],
    xp: 0.7,
  },
  leadIngotFromDust: {
    inputs: [{ item: tf.pulverizedLead }],
    outputs: [{ item: tf.leadIngot }],
    xp: 0.8,
  },
  manaInfusedIngotFromDust: {
    inputs: [{ item: tf.pulverizedManaInfusedMetal }],
    outputs: [{ item: tf.manaInfusedIngot }],
    xp: 1.5,
  },
  nickelIngotFromDust: {
    inputs: [{ item: tf.pulverizedNickel }],
    outputs: [{ item: tf.nickelIngot }],
    xp: 1,
  },
  oreProcessing: {
    aluminum: {
      inputs: [{ item: tf.aluminumOre }],
      outputs: [{ item: tf.aluminumIngot }],
      amountSuffix: true,
      xp: 0.6,
    },
    copper: {
      inputs: [{ item: tf.copperOre }],
      outputs: [{ item: tf.copperIngot }],
      amountSuffix: true,
      xp: 0.6,
    },
    iridium: {
      inputs: [{ item: tf.iridiumOre }],
      outputs: [{ item: tf.iridiumIngot }],
      amountSuffix: true,
      xp: 1.2,
    },
    lead: {
      inputs: [{ item: tf.leadOre }],
      outputs: [{ item: tf.leadIngot }],
      amountSuffix: true,
      xp: 0.8,
    },
    manaInfused: {
      inputs: [{ item: tf.manaInfusedOre }],
      outputs: [{ item: tf.manaInfusedIngot }],
      amountSuffix: true,
      xp: 1.5,
    },
    nickel: {
      inputs: [{ item: tf.nickelOre }],
      outputs: [{ item: tf.nickelIngot }],
      amountSuffix: true,
      xp: 1,
    },
    platinum: {
      inputs: [{ item: tf.platinumOre }],
      outputs: [{ item: tf.platinumIngot }],
      amountSuffix: true,
      xp: 1,
    },
    silver: {
      inputs: [{ item: tf.silverOre }],
      outputs: [{ item: tf.silverIngot }],
      amountSuffix: true,
      xp: 0.9,
    },
    tin: {
      inputs: [{ item: tf.tinOre }],
      outputs: [{ item: tf.tinIngot }],
      amountSuffix: true,
      xp: 0.7,
    },
  },
  platinumIngotFromDust: {
    inputs: [{ item: tf.pulverizedPlatinum }],
    outputs: [{ item: tf.platinumIngot }],
    xp: 1,
  },
  rockwool: {
    inputs: [{ item: tf.slag }],
    outputs: [{ item: tf.lightGrayRockwool }],
    xp: 0.1,
  },
  silverIngotFromDust: {
    inputs: [{ item: tf.pulverizedSilver }],
    outputs: [{ item: tf.silverIngot }],
    xp: 0.9,
  },
  tinIngotFromDust: {
    inputs: [{ item: tf.pulverizedTin }],
    outputs: [{ item: tf.tinIngot }],
    xp: 0.7,
  },
});

import Smelter from '../components/recipe/Smelter.astro';
import { defineRecipeType, defineRecipes } from '../../../define.ts';
import mc from '../../minecraft/items.ts';
import tfItemGroups from '../../thermal-foundation/item-groups.ts';
import tf from '../../thermal-foundation/items.ts';

export const smelter = defineRecipeType('1.12/thermal-expansion', {
  name: 'Induction Smelter',
  url: 'induction-smelter/',
  withEnergy: true,
  component: Smelter,
});

export default defineRecipes(smelter, {
  bronzeIngot: {
    copperIngotAndPulverizedTin: {
      inputs: [{ item: tf.copperIngot, amount: 3 }, { item: tf.pulverizedTin }],
      outputs: [{ item: tf.bronzeIngot, amount: 4 }],
      energy: 4_400,
    },
    copperIngotAndTinIngot: {
      inputs: [{ item: tf.copperIngot, amount: 3 }, { item: tf.tinIngot }],
      outputs: [{ item: tf.bronzeIngot, amount: 4 }],
      energy: 4_800,
    },
    pulverizedCopperAndPulverizedTin: {
      inputs: [{ item: tf.pulverizedCopper, amount: 3 }, { item: tf.pulverizedTin }],
      outputs: [{ item: tf.bronzeIngot, amount: 4 }],
      energy: 3_200,
    },
    pulverizedCopperAndTinIngot: {
      inputs: [{ item: tf.pulverizedCopper, amount: 3 }, { item: tf.tinIngot }],
      outputs: [{ item: tf.bronzeIngot, amount: 4 }],
      energy: 3_600,
    },
  },
  constantanIngot: {
    copperIngotAndNickelIngot: {
      inputs: [{ item: tf.copperIngot }, { item: tf.nickelIngot }],
      outputs: [{ item: tf.constantanIngot, amount: 2 }],
      energy: 2_400,
    },
    copperIngotAndPulverizedNickel: {
      inputs: [{ item: tf.copperIngot }, { item: tf.pulverizedNickel }],
      outputs: [{ item: tf.constantanIngot, amount: 2 }],
      energy: 2_000,
    },
    pulverizedCopperAndNickelIngot: {
      inputs: [{ item: tf.pulverizedCopper }, { item: tf.nickelIngot }],
      outputs: [{ item: tf.constantanIngot, amount: 2 }],
      energy: 2_000,
    },
    pulverizedCopperAndPulverizedNickel: {
      inputs: [{ item: tf.pulverizedCopper }, { item: tf.pulverizedNickel }],
      outputs: [{ item: tf.constantanIngot, amount: 2 }],
      energy: 1_600,
    },
  },
  dustSmelting: {
    aluminum: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedAluminum }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    bronze: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeBlend }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    constantan: {
      inputs: [{ item: mc.sand }, { item: tf.constantanBlend }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    copper: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedCopper }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    electrum: {
      inputs: [{ item: mc.sand }, { item: tf.electrumBlend }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    enderium: {
      inputs: [{ item: mc.sand }, { item: tf.enderiumBlend }],
      outputs: [{ item: tf.enderiumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    gold: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedGold }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    invar: {
      inputs: [{ item: mc.sand }, { item: tf.invarBlend }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    iridium: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedIridium }],
      outputs: [{ item: tf.iridiumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    iron: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedIron }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    lead: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedLead }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    lumium: {
      inputs: [{ item: mc.sand }, { item: tf.lumiumBlend }],
      outputs: [{ item: tf.lumiumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    manaInfused: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedManaInfusedMetal }],
      outputs: [{ item: tf.manaInfusedIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    metal: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalDust }],
      outputs: [{ itemGroup: tfItemGroups.metalIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    nickel: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedNickel }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    platinum: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedPlatinum }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    signalum: {
      inputs: [{ item: mc.sand }, { item: tf.signalumBlend }],
      outputs: [{ item: tf.signalumIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    silver: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedSilver }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    steel: {
      inputs: [{ item: mc.sand }, { item: tf.steelBlend }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
    tin: {
      inputs: [{ item: mc.sand }, { item: tf.pulverizedTin }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 25 }],
      energy: 1_000,
    },
  },
  electrumIngot: {
    goldIngotAndPulverizedSilver: {
      inputs: [{ item: mc.goldIngot }, { item: tf.pulverizedSilver }],
      outputs: [{ item: tf.electrumIngot, amount: 2 }],
      energy: 2_000,
    },
    goldIngotAndSilverIngot: {
      inputs: [{ item: mc.goldIngot }, { item: tf.silverIngot }],
      outputs: [{ item: tf.electrumIngot, amount: 2 }],
      energy: 2_400,
    },
    pulverizedGoldAndPulverizedSilver: {
      inputs: [{ item: tf.pulverizedGold }, { item: tf.pulverizedSilver }],
      outputs: [{ item: tf.electrumIngot, amount: 2 }],
      energy: 1_600,
    },
    pulverizedGoldAndSilverIngot: {
      inputs: [{ item: tf.pulverizedGold }, { item: tf.silverIngot }],
      outputs: [{ item: tf.electrumIngot, amount: 2 }],
      energy: 2_000,
    },
  },
  hardenedAluminumGlass: {
    inputs: [
      { item: tf.pulverizedAluminum },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedAluminumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedBronzeGlass: {
    inputs: [
      { item: tf.bronzeBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedBronzeGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedConstantanGlass: {
    inputs: [
      { item: tf.constantanBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedConstantanGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedCopperGlass: {
    inputs: [
      { item: tf.pulverizedCopper },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedCopperGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedElectrumGlass: {
    inputs: [
      { item: tf.electrumBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedElectrumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedEnderiumGlass: {
    inputs: [
      { item: tf.enderiumBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedEnderiumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedGlass: {
    inputs: [
      { item: tf.pulverizedLead, amount: 1 },
      { item: tf.pulverizedObsidian, amount: 4 },
    ],
    outputs: [{ item: tf.hardenedGlass, amount: 2 }],
    energy: 8_000,
  },
  hardenedGlassMetal: {
    inputs: [
      {
        item: [
          tf.pulverizedCopper,
          tf.pulverizedTin,
          tf.pulverizedSilver,
          tf.pulverizedLead,
          tf.pulverizedAluminum,
          tf.pulverizedNickel,
          tf.pulverizedPlatinum,
          tf.pulverizedIridium,
          tf.steelBlend,
          tf.electrumBlend,
          tf.invarBlend,
          tf.bronzeBlend,
          tf.constantanBlend,
          tf.signalumBlend,
          tf.lumiumBlend,
          tf.enderiumBlend,
        ],
      },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      {
        item: [
          tf.hardenedCopperGlass,
          tf.hardenedTinGlass,
          tf.hardenedSilverGlass,
          tf.hardenedGlass,
          tf.hardenedAluminumGlass,
          tf.hardenedNickelGlass,
          tf.hardenedPlatinumGlass,
          tf.hardenedIridiumGlass,
          tf.hardenedSteelGlass,
          tf.hardenedElectrumGlass,
          tf.hardenedInvarGlass,
          tf.hardenedBronzeGlass,
          tf.hardenedConstantanGlass,
          tf.hardenedSignalumGlass,
          tf.hardenedLumiumGlass,
          tf.hardenedEnderiumGlass,
        ],
        amount: 2,
      },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
    results: [
      { html: '<a href="/docs/1.12/thermal/hardened-glass/">Metal Hardened Glass</a>' },
      { item: tf.richSlag },
    ],
    ingredients: [{ html: 'Metal Dust' }, { itemGroup: tfItemGroups.hardenedGlass }],
  },
  hardenedInvarGlass: {
    inputs: [
      { item: tf.invarBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedInvarGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedIridiumGlass: {
    inputs: [
      { item: tf.pulverizedIridium },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedIridiumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedLeadGlass: {
    inputs: [
      { item: tf.pulverizedLead },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedLumiumGlass: {
    inputs: [
      { item: tf.lumiumBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedLumiumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedNickelGlass: {
    inputs: [
      { item: tf.pulverizedNickel },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedNickelGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedPlatinumGlass: {
    inputs: [
      { item: tf.pulverizedPlatinum },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedPlatinumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedSignalumGlass: {
    inputs: [
      { item: tf.signalumBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedSignalumGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedSilverGlass: {
    inputs: [
      { item: tf.pulverizedSilver },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedSilverGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedSteelGlass: {
    inputs: [
      { item: tf.steelBlend },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedSteelGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  hardenedTinGlass: {
    inputs: [
      { item: tf.pulverizedTin },
      { itemGroup: tfItemGroups.hardenedGlass, amount: 2, randomCycle: true },
    ],
    outputs: [
      { item: tf.hardenedTinGlass, amount: 2 },
      { item: tf.richSlag, chance: 15 },
    ],
    energy: 6_000,
  },
  invarIngot: {
    ironIngotAndNickelIngot: {
      inputs: [{ item: mc.ironIngot, amount: 2 }, { item: tf.nickelIngot }],
      outputs: [{ item: tf.invarIngot, amount: 3 }],
      energy: 3_600,
    },
    ironIngotAndPulverizedNickel: {
      inputs: [{ item: mc.ironIngot, amount: 2 }, { item: tf.pulverizedNickel }],
      outputs: [{ item: tf.invarIngot, amount: 3 }],
      energy: 3_200,
    },
    pulverizedIronAndNickelIngot: {
      inputs: [{ item: tf.pulverizedIron, amount: 2 }, { item: tf.nickelIngot }],
      outputs: [{ item: tf.invarIngot, amount: 3 }],
      energy: 2_800,
    },
    pulverizedIronAndPulverizedNickel: {
      inputs: [{ item: tf.pulverizedIron, amount: 2 }, { item: tf.pulverizedNickel }],
      outputs: [{ item: tf.invarIngot, amount: 3 }],
      energy: 2_400,
    },
  },
  netherBricks: {
    inputs: [{ item: mc.soulSand }, { item: mc.netherrack, amount: 2 }],
    outputs: [
      { item: mc.netherBricks, amount: 2 },
      { item: tf.sulfur, chance: 25 },
    ],
    energy: 4_000,
  },
  oreProcessing: {
    aluminum: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumOre }],
      outputs: [
        { item: tf.aluminumIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    copper: {
      inputs: [{ item: mc.sand }, { item: tf.copperOre }],
      outputs: [
        { item: tf.copperIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    gold: {
      inputs: [{ item: mc.sand }, { item: mc.goldOre }],
      outputs: [
        { item: mc.goldIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 20 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iridium: {
      inputs: [{ item: mc.sand }, { item: tf.iridiumOre }],
      outputs: [
        { item: tf.iridiumIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iron: {
      inputs: [{ item: mc.sand }, { item: mc.ironOre }],
      outputs: [
        { item: mc.ironIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    lapisLazuli: {
      inputs: [{ item: mc.sand }, { item: mc.lapisLazuliOre }],
      outputs: [
        { item: mc.lapisLazuli, amount: 8 },
        { item: tf.richSlag, chance: 50 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    lead: {
      inputs: [{ item: mc.sand }, { item: tf.leadOre }],
      outputs: [
        { item: tf.leadIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    manaInfused: {
      inputs: [{ item: mc.sand }, { item: tf.manaInfusedOre }],
      outputs: [
        { item: tf.manaInfusedIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    netherQuartz: {
      inputs: [{ item: mc.sand }, { item: mc.netherQuartzOre }],
      outputs: [
        { item: mc.netherQuartz, amount: 4 },
        { item: tf.richSlag, chance: 50 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    nickel: {
      inputs: [{ item: mc.sand }, { item: tf.nickelOre }],
      outputs: [
        { item: tf.nickelIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 15 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    platinum: {
      inputs: [{ item: mc.sand }, { item: tf.platinumOre }],
      outputs: [
        { item: tf.platinumIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    redstone: {
      inputs: [{ item: mc.sand }, { item: mc.redstoneOre }],
      outputs: [
        { item: mc.redstone, amount: 8 },
        { item: tf.richSlag, chance: 50 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    silver: {
      inputs: [{ item: mc.sand }, { item: tf.silverOre }],
      outputs: [
        { item: tf.silverIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    tin: {
      inputs: [{ item: mc.sand }, { item: tf.tinOre }],
      outputs: [
        { item: tf.tinIngot, amount: 2 },
        { item: tf.richSlag, amount: 1, chance: 5 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
  },
  oreProcessingCinnabar: {
    aluminum: {
      inputs: [{ item: tf.cinnabar }, { item: tf.aluminumOre }],
      outputs: [
        { item: tf.aluminumIngot, amount: 3 },
        { item: mc.ironIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    copper: {
      inputs: [{ item: tf.cinnabar }, { item: tf.copperOre }],
      outputs: [
        { item: tf.copperIngot, amount: 3 },
        { item: mc.goldIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    gold: {
      inputs: [{ item: tf.cinnabar }, { item: mc.goldOre }],
      outputs: [
        { item: mc.goldIngot, amount: 3 },
        { item: tf.richSlag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iridium: {
      inputs: [{ item: tf.cinnabar }, { item: tf.iridiumOre }],
      outputs: [
        { item: tf.iridiumIngot, amount: 3 },
        { item: tf.platinumIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iron: {
      inputs: [{ item: tf.cinnabar }, { item: mc.ironOre }],
      outputs: [
        { item: mc.ironIngot, amount: 3 },
        { item: tf.nickelIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    lead: {
      inputs: [{ item: tf.cinnabar }, { item: tf.leadOre }],
      outputs: [
        { item: tf.leadIngot, amount: 3 },
        { item: tf.silverIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    manaInfused: {
      inputs: [{ item: tf.cinnabar }, { item: tf.manaInfusedOre }],
      outputs: [
        { item: tf.manaInfusedIngot, amount: 3 },
        { item: mc.goldIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    nickel: {
      inputs: [{ item: tf.cinnabar }, { item: tf.nickelOre }],
      outputs: [
        { item: tf.nickelIngot, amount: 3 },
        { item: tf.platinumIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    platinum: {
      inputs: [{ item: tf.cinnabar }, { item: tf.platinumOre }],
      outputs: [
        { item: tf.platinumIngot, amount: 3 },
        { item: tf.iridiumIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    silver: {
      inputs: [{ item: tf.cinnabar }, { item: tf.silverOre }],
      outputs: [
        { item: tf.silverIngot, amount: 3 },
        { item: tf.leadIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    tin: {
      inputs: [{ item: tf.cinnabar }, { item: tf.tinOre }],
      outputs: [
        { item: tf.tinIngot, amount: 3 },
        { item: mc.ironIngot, amount: 1, chance: 100 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
  },
  oreProcessingRichSlag: {
    aluminum: {
      inputs: [{ item: tf.richSlag }, { item: tf.aluminumOre }],
      outputs: [
        { item: tf.aluminumIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    copper: {
      inputs: [{ item: tf.richSlag }, { item: tf.copperOre }],
      outputs: [
        { item: tf.copperIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    gold: {
      inputs: [{ item: tf.richSlag }, { item: mc.goldOre }],
      outputs: [
        { item: mc.goldIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iridium: {
      inputs: [{ item: tf.richSlag }, { item: tf.iridiumOre }],
      outputs: [
        { item: tf.iridiumIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    iron: {
      inputs: [{ item: tf.richSlag }, { item: mc.ironOre }],
      outputs: [
        { item: mc.ironIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    lead: {
      inputs: [{ item: tf.richSlag }, { item: tf.leadOre }],
      outputs: [
        { item: tf.leadIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    manaInfused: {
      inputs: [{ item: tf.richSlag }, { item: tf.manaInfusedOre }],
      outputs: [
        { item: tf.manaInfusedIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    nickel: {
      inputs: [{ item: tf.richSlag }, { item: tf.nickelOre }],
      outputs: [
        { item: tf.nickelIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    platinum: {
      inputs: [{ item: tf.richSlag }, { item: tf.platinumOre }],
      outputs: [
        { item: tf.platinumIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    silver: {
      inputs: [{ item: tf.richSlag }, { item: tf.silverOre }],
      outputs: [
        { item: tf.silverIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
    tin: {
      inputs: [{ item: tf.richSlag }, { item: tf.tinOre }],
      outputs: [
        { item: tf.tinIngot, amount: 3 },
        { item: tf.slag, amount: 1, chance: 75 },
      ],
      amountSuffix: true,
      energy: 4_000,
    },
  },
  recycling: {
    aluminumAxe: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumAxe }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumBoots: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumBoots }],
      outputs: [
        { item: tf.aluminumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    aluminumChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumChestplate }],
      outputs: [
        { item: tf.aluminumIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    aluminumExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumExcavator }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumFishingRod }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumGear: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumGear }],
      outputs: [
        { item: tf.aluminumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    aluminumHammer: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumHammer }],
      outputs: [
        { item: tf.aluminumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    aluminumHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumHelmet }],
      outputs: [
        { item: tf.aluminumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    aluminumHoe: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumHoe }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumHorseArmor }],
      outputs: [
        { item: tf.aluminumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    aluminumLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumLeggings }],
      outputs: [
        { item: tf.aluminumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    aluminumPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumPickaxe }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumPlate }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    aluminumReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumReinforcedBow }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumShears: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumShears }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumShield: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumShield }],
      outputs: [
        { item: tf.aluminumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    aluminumShovel: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumShovel }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumSickle: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumSickle }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    aluminumSword: {
      inputs: [{ item: mc.sand }, { item: tf.aluminumSword }],
      outputs: [{ item: tf.aluminumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    anvil: {
      inputs: [{ item: mc.sand }, { item: mc.anvil }],
      outputs: [
        { item: mc.ironIngot, amount: 31 },
        { item: tf.slag, chance: 50 },
      ],
      energy: 4_000,
    },
    bronzeAxe: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeAxe }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeBoots: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeBoots }],
      outputs: [
        { item: tf.bronzeIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    bronzeChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeChestplate }],
      outputs: [
        { item: tf.bronzeIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    bronzeExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeExcavator }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeFishingRod }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeGear: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeGear }],
      outputs: [
        { item: tf.bronzeIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    bronzeHammer: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeHammer }],
      outputs: [
        { item: tf.bronzeIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    bronzeHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeHelmet }],
      outputs: [
        { item: tf.bronzeIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    bronzeHoe: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeHoe }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeHorseArmor }],
      outputs: [
        { item: tf.bronzeIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    bronzeLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeLeggings }],
      outputs: [
        { item: tf.bronzeIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    bronzePickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.bronzePickaxe }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzePlate: {
      inputs: [{ item: mc.sand }, { item: tf.bronzePlate }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    bronzeReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeReinforcedBow }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeShears: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeShears }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeShield: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeShield }],
      outputs: [
        { item: tf.bronzeIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    bronzeShovel: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeShovel }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeSickle: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeSickle }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bronzeSword: {
      inputs: [{ item: mc.sand }, { item: tf.bronzeSword }],
      outputs: [{ item: tf.bronzeIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    bucket: {
      inputs: [{ item: mc.sand }, { item: mc.bucket }],
      outputs: [
        { item: mc.ironIngot, amount: 3 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 4_000,
    },
    cauldron: {
      inputs: [{ item: mc.sand }, { item: mc.cauldron }],
      outputs: [
        { item: mc.ironIngot, amount: 7 },
        { item: tf.slag, chance: 35 },
      ],
      energy: 4_000,
    },
    clock: {
      inputs: [{ item: mc.sand }, { item: mc.clock }],
      outputs: [
        { item: mc.goldIngot, amount: 4 },
        { item: tf.richSlag, chance: 20 },
      ],
      energy: 4_000,
    },
    compass: {
      inputs: [{ item: mc.sand }, { item: mc.compass }],
      outputs: [
        { item: mc.ironIngot, amount: 4 },
        { item: tf.richSlag, chance: 20 },
      ],
      energy: 4_000,
    },
    constantanAxe: {
      inputs: [{ item: mc.sand }, { item: tf.constantanAxe }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanBoots: {
      inputs: [{ item: mc.sand }, { item: tf.constantanBoots }],
      outputs: [
        { item: tf.constantanIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    constantanChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.constantanChestplate }],
      outputs: [
        { item: tf.constantanIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    constantanExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.constantanExcavator }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.constantanFishingRod }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanGear: {
      inputs: [{ item: mc.sand }, { item: tf.constantanGear }],
      outputs: [
        { item: tf.constantanIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    constantanHammer: {
      inputs: [{ item: mc.sand }, { item: tf.constantanHammer }],
      outputs: [
        { item: tf.constantanIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    constantanHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.constantanHelmet }],
      outputs: [
        { item: tf.constantanIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    constantanHoe: {
      inputs: [{ item: mc.sand }, { item: tf.constantanHoe }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.constantanHorseArmor }],
      outputs: [
        { item: tf.constantanIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    constantanLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.constantanLeggings }],
      outputs: [
        { item: tf.constantanIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    constantanPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.constantanPickaxe }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanPlate: {
      inputs: [{ item: mc.sand }, { item: tf.constantanPlate }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    constantanReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.constantanReinforcedBow }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanShears: {
      inputs: [{ item: mc.sand }, { item: tf.constantanShears }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanShield: {
      inputs: [{ item: mc.sand }, { item: tf.constantanShield }],
      outputs: [
        { item: tf.constantanIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    constantanShovel: {
      inputs: [{ item: mc.sand }, { item: tf.constantanShovel }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanSickle: {
      inputs: [{ item: mc.sand }, { item: tf.constantanSickle }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    constantanSword: {
      inputs: [{ item: mc.sand }, { item: tf.constantanSword }],
      outputs: [{ item: tf.constantanIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperAxe: {
      inputs: [{ item: mc.sand }, { item: tf.copperAxe }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperBoots: {
      inputs: [{ item: mc.sand }, { item: tf.copperBoots }],
      outputs: [
        { item: tf.copperIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    copperChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.copperChestplate }],
      outputs: [
        { item: tf.copperIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    copperExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.copperExcavator }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.copperFishingRod }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperGear: {
      inputs: [{ item: mc.sand }, { item: tf.copperGear }],
      outputs: [
        { item: tf.copperIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    copperHammer: {
      inputs: [{ item: mc.sand }, { item: tf.copperHammer }],
      outputs: [
        { item: tf.copperIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    copperHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.copperHelmet }],
      outputs: [
        { item: tf.copperIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    copperHoe: {
      inputs: [{ item: mc.sand }, { item: tf.copperHoe }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.copperHorseArmor }],
      outputs: [
        { item: tf.copperIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    copperLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.copperLeggings }],
      outputs: [
        { item: tf.copperIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    copperPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.copperPickaxe }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperPlate: {
      inputs: [{ item: mc.sand }, { item: tf.copperPlate }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    copperReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.copperReinforcedBow }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperShears: {
      inputs: [{ item: mc.sand }, { item: tf.copperShears }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperShield: {
      inputs: [{ item: mc.sand }, { item: tf.copperShield }],
      outputs: [
        { item: tf.copperIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    copperShovel: {
      inputs: [{ item: mc.sand }, { item: tf.copperShovel }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperSickle: {
      inputs: [{ item: mc.sand }, { item: tf.copperSickle }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    copperSword: {
      inputs: [{ item: mc.sand }, { item: tf.copperSword }],
      outputs: [{ item: tf.copperIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumAxe: {
      inputs: [{ item: mc.sand }, { item: tf.electrumAxe }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumBoots: {
      inputs: [{ item: mc.sand }, { item: tf.electrumBoots }],
      outputs: [
        { item: tf.electrumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    electrumChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.electrumChestplate }],
      outputs: [
        { item: tf.electrumIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    electrumExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.electrumExcavator }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.electrumFishingRod }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumGear: {
      inputs: [{ item: mc.sand }, { item: tf.electrumGear }],
      outputs: [
        { item: tf.electrumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    electrumHammer: {
      inputs: [{ item: mc.sand }, { item: tf.electrumHammer }],
      outputs: [
        { item: tf.electrumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    electrumHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.electrumHelmet }],
      outputs: [
        { item: tf.electrumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    electrumHoe: {
      inputs: [{ item: mc.sand }, { item: tf.electrumHoe }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.electrumHorseArmor }],
      outputs: [
        { item: tf.electrumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    electrumLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.electrumLeggings }],
      outputs: [
        { item: tf.electrumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    electrumPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.electrumPickaxe }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.electrumPlate }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    electrumReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.electrumReinforcedBow }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumShears: {
      inputs: [{ item: mc.sand }, { item: tf.electrumShears }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumShield: {
      inputs: [{ item: mc.sand }, { item: tf.electrumShield }],
      outputs: [
        { item: tf.electrumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    electrumShovel: {
      inputs: [{ item: mc.sand }, { item: tf.electrumShovel }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumSickle: {
      inputs: [{ item: mc.sand }, { item: tf.electrumSickle }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    electrumSword: {
      inputs: [{ item: mc.sand }, { item: tf.electrumSword }],
      outputs: [{ item: tf.electrumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    enderiumGear: {
      inputs: [{ item: mc.sand }, { item: tf.enderiumGear }],
      outputs: [
        { item: tf.enderiumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    enderiumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.enderiumPlate }],
      outputs: [{ item: tf.enderiumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    goldExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.goldExcavator }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    goldFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.goldFishingRod }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    goldGear: {
      inputs: [{ item: mc.sand }, { item: tf.goldGear }],
      outputs: [
        { item: mc.goldIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    goldHammer: {
      inputs: [{ item: mc.sand }, { item: tf.goldHammer }],
      outputs: [
        { item: mc.goldIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    goldPlate: {
      inputs: [{ item: mc.sand }, { item: tf.goldPlate }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    goldReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.goldReinforcedBow }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    goldShears: {
      inputs: [{ item: mc.sand }, { item: tf.goldShears }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    goldShield: {
      inputs: [{ item: mc.sand }, { item: tf.goldShield }],
      outputs: [
        { item: mc.goldIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    goldSickle: {
      inputs: [{ item: mc.sand }, { item: tf.goldSickle }],
      outputs: [{ item: mc.goldIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    hopper: {
      inputs: [{ item: mc.sand }, { item: mc.hopper }],
      outputs: [
        { item: mc.ironIngot, amount: 5 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 4_000,
    },
    invarAxe: {
      inputs: [{ item: mc.sand }, { item: tf.invarAxe }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarBoots: {
      inputs: [{ item: mc.sand }, { item: tf.invarBoots }],
      outputs: [
        { item: tf.invarIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    invarChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.invarChestplate }],
      outputs: [
        { item: tf.invarIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    invarExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.invarExcavator }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.invarFishingRod }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarGear: {
      inputs: [{ item: mc.sand }, { item: tf.invarGear }],
      outputs: [
        { item: tf.invarIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    invarHammer: {
      inputs: [{ item: mc.sand }, { item: tf.invarHammer }],
      outputs: [
        { item: tf.invarIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    invarHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.invarHelmet }],
      outputs: [
        { item: tf.invarIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    invarHoe: {
      inputs: [{ item: mc.sand }, { item: tf.invarHoe }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.invarHorseArmor }],
      outputs: [
        { item: tf.invarIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    invarLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.invarLeggings }],
      outputs: [
        { item: tf.invarIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    invarPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.invarPickaxe }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarPlate: {
      inputs: [{ item: mc.sand }, { item: tf.invarPlate }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    invarReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.invarReinforcedBow }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarShears: {
      inputs: [{ item: mc.sand }, { item: tf.invarShears }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarShield: {
      inputs: [{ item: mc.sand }, { item: tf.invarShield }],
      outputs: [
        { item: tf.invarIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    invarShovel: {
      inputs: [{ item: mc.sand }, { item: tf.invarShovel }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarSickle: {
      inputs: [{ item: mc.sand }, { item: tf.invarSickle }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    invarSword: {
      inputs: [{ item: mc.sand }, { item: tf.invarSword }],
      outputs: [{ item: tf.invarIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    iridiumGear: {
      inputs: [{ item: mc.sand }, { item: tf.iridiumGear }],
      outputs: [
        { item: tf.iridiumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    iridiumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.iridiumPlate }],
      outputs: [{ item: tf.iridiumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    ironBars: {
      inputs: [{ item: mc.sand }, { item: mc.ironBars }],
      outputs: [
        { item: mc.ironNugget, amount: 3 },
        { item: tf.slag, chance: 5 },
      ],
      energy: 4_000,
    },
    ironDoor: {
      inputs: [{ item: mc.sand }, { item: mc.ironDoor }],
      outputs: [
        { item: mc.ironIngot, amount: 2 },
        { item: tf.slag, chance: 10 },
      ],
      energy: 4_000,
    },
    ironExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.ironExcavator }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    ironFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.ironFishingRod }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    ironGear: {
      inputs: [{ item: mc.sand }, { item: tf.ironGear }],
      outputs: [
        { item: mc.ironIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    ironHammer: {
      inputs: [{ item: mc.sand }, { item: tf.ironHammer }],
      outputs: [
        { item: mc.ironIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    ironPlate: {
      inputs: [{ item: mc.sand }, { item: tf.ironPlate }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    ironReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.ironReinforcedBow }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    ironShield: {
      inputs: [{ item: mc.sand }, { item: tf.ironShield }],
      outputs: [
        { item: mc.ironIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    ironSickle: {
      inputs: [{ item: mc.sand }, { item: tf.ironSickle }],
      outputs: [{ item: mc.ironIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    ironTrapdoor: {
      inputs: [{ item: mc.sand }, { item: mc.ironTrapdoor }],
      outputs: [
        { item: mc.ironIngot, amount: 3 },
        { item: tf.slag, chance: 5 },
      ],
      energy: 4_000,
    },
    leadAxe: {
      inputs: [{ item: mc.sand }, { item: tf.leadAxe }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadBoots: {
      inputs: [{ item: mc.sand }, { item: tf.leadBoots }],
      outputs: [
        { item: tf.leadIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    leadChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.leadChestplate }],
      outputs: [
        { item: tf.leadIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    leadExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.leadExcavator }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.leadFishingRod }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadGear: {
      inputs: [{ item: mc.sand }, { item: tf.leadGear }],
      outputs: [
        { item: tf.leadIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    leadHammer: {
      inputs: [{ item: mc.sand }, { item: tf.leadHammer }],
      outputs: [
        { item: tf.leadIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    leadHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.leadHelmet }],
      outputs: [
        { item: tf.leadIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    leadHoe: {
      inputs: [{ item: mc.sand }, { item: tf.leadHoe }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.leadHorseArmor }],
      outputs: [
        { item: tf.leadIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    leadLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.leadLeggings }],
      outputs: [
        { item: tf.leadIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    leadPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.leadPickaxe }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadPlate: {
      inputs: [{ item: mc.sand }, { item: tf.leadPlate }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    leadReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.leadReinforcedBow }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadShears: {
      inputs: [{ item: mc.sand }, { item: tf.leadShears }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadShield: {
      inputs: [{ item: mc.sand }, { item: tf.leadShield }],
      outputs: [
        { item: tf.leadIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    leadShovel: {
      inputs: [{ item: mc.sand }, { item: tf.leadShovel }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadSickle: {
      inputs: [{ item: mc.sand }, { item: tf.leadSickle }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    leadSword: {
      inputs: [{ item: mc.sand }, { item: tf.leadSword }],
      outputs: [{ item: tf.leadIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    lumiumGear: {
      inputs: [{ item: mc.sand }, { item: tf.lumiumGear }],
      outputs: [
        { item: tf.lumiumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    lumiumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.lumiumPlate }],
      outputs: [{ item: tf.lumiumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    manaInfusedGear: {
      inputs: [{ item: mc.sand }, { item: tf.manaInfusedGear }],
      outputs: [
        { item: tf.manaInfusedIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    manaInfusedPlate: {
      inputs: [{ item: mc.sand }, { item: tf.manaInfusedPlate }],
      outputs: [{ item: tf.manaInfusedIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    metalAxe: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalAxe }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalBoots: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalBoots }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    metalChestplate: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalChestplate }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    metalExcavator: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalExcavator }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalFishingRod: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalFishingRod }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalGear: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalGear }],
      outputs: [
        { itemGroup: tfItemGroups.metalIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    metalHammer: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalHammer }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    metalHelmet: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalHelmet }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    metalHoe: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalHoe }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalHorseArmor: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalHorseArmor }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    metalLeggings: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalLeggings }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    metalPickaxe: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalPickaxe }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalPlate: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalPlate }],
      outputs: [{ itemGroup: tfItemGroups.metalIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    metalReinforcedBow: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalReinforcedBow }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalShears: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalShears }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalShield: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalShield }],
      outputs: [
        { itemGroup: tfItemGroups.equipmentMetalIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    metalShovel: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalShovel }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalSickle: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalSickle }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    metalSword: {
      inputs: [{ item: mc.sand }, { itemGroup: tfItemGroups.metalSword }],
      outputs: [{ itemGroup: tfItemGroups.equipmentMetalIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    minecart: {
      inputs: [{ item: mc.sand }, { item: mc.minecart }],
      outputs: [
        { item: mc.ironIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 4_000,
    },
    minecartWithChest: {
      inputs: [{ item: mc.sand }, { item: mc.minecartWithChest }],
      outputs: [
        { item: mc.ironIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 4_000,
    },
    minecartWithFurnace: {
      inputs: [{ item: mc.sand }, { item: mc.minecartWithFurnace }],
      outputs: [
        { item: mc.ironIngot, amount: 4 },
        { item: tf.slag, chance: 30 },
      ],
      energy: 4_000,
    },
    minecartWithHopper: {
      inputs: [{ item: mc.sand }, { item: mc.minecartWithHopper }],
      outputs: [
        { item: mc.ironIngot, amount: 8 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 4_000,
    },
    nickelAxe: {
      inputs: [{ item: mc.sand }, { item: tf.nickelAxe }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelBoots: {
      inputs: [{ item: mc.sand }, { item: tf.nickelBoots }],
      outputs: [
        { item: tf.nickelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    nickelChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.nickelChestplate }],
      outputs: [
        { item: tf.nickelIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    nickelExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.nickelExcavator }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.nickelFishingRod }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelGear: {
      inputs: [{ item: mc.sand }, { item: tf.nickelGear }],
      outputs: [
        { item: tf.nickelIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    nickelHammer: {
      inputs: [{ item: mc.sand }, { item: tf.nickelHammer }],
      outputs: [
        { item: tf.nickelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    nickelHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.nickelHelmet }],
      outputs: [
        { item: tf.nickelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    nickelHoe: {
      inputs: [{ item: mc.sand }, { item: tf.nickelHoe }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.nickelHorseArmor }],
      outputs: [
        { item: tf.nickelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    nickelLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.nickelLeggings }],
      outputs: [
        { item: tf.nickelIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    nickelPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.nickelPickaxe }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelPlate: {
      inputs: [{ item: mc.sand }, { item: tf.nickelPlate }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    nickelReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.nickelReinforcedBow }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelShears: {
      inputs: [{ item: mc.sand }, { item: tf.nickelShears }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelShield: {
      inputs: [{ item: mc.sand }, { item: tf.nickelShield }],
      outputs: [
        { item: tf.nickelIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    nickelShovel: {
      inputs: [{ item: mc.sand }, { item: tf.nickelShovel }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelSickle: {
      inputs: [{ item: mc.sand }, { item: tf.nickelSickle }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    nickelSword: {
      inputs: [{ item: mc.sand }, { item: tf.nickelSword }],
      outputs: [{ item: tf.nickelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumAxe: {
      inputs: [{ item: mc.sand }, { item: tf.platinumAxe }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumBoots: {
      inputs: [{ item: mc.sand }, { item: tf.platinumBoots }],
      outputs: [
        { item: tf.platinumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    platinumChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.platinumChestplate }],
      outputs: [
        { item: tf.platinumIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    platinumExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.platinumExcavator }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.platinumFishingRod }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumGear: {
      inputs: [{ item: mc.sand }, { item: tf.platinumGear }],
      outputs: [
        { item: tf.platinumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    platinumHammer: {
      inputs: [{ item: mc.sand }, { item: tf.platinumHammer }],
      outputs: [
        { item: tf.platinumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    platinumHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.platinumHelmet }],
      outputs: [
        { item: tf.platinumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    platinumHoe: {
      inputs: [{ item: mc.sand }, { item: tf.platinumHoe }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.platinumHorseArmor }],
      outputs: [
        { item: tf.platinumIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    platinumLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.platinumLeggings }],
      outputs: [
        { item: tf.platinumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    platinumPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.platinumPickaxe }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.platinumPlate }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    platinumReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.platinumReinforcedBow }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumShears: {
      inputs: [{ item: mc.sand }, { item: tf.platinumShears }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumShield: {
      inputs: [{ item: mc.sand }, { item: tf.platinumShield }],
      outputs: [
        { item: tf.platinumIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    platinumShovel: {
      inputs: [{ item: mc.sand }, { item: tf.platinumShovel }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumSickle: {
      inputs: [{ item: mc.sand }, { item: tf.platinumSickle }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    platinumSword: {
      inputs: [{ item: mc.sand }, { item: tf.platinumSword }],
      outputs: [{ item: tf.platinumIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    poweredRail: {
      inputs: [{ item: mc.sand }, { item: mc.poweredRail }],
      outputs: [
        { item: mc.goldNugget, amount: 6 },
        { item: tf.slag, chance: 10 },
      ],
      energy: 4_000,
    },
    rail: {
      inputs: [{ item: mc.sand }, { item: mc.rail }],
      outputs: [
        { item: mc.ironNugget, amount: 3 },
        { item: tf.slag, chance: 5 },
      ],
      energy: 4_000,
    },
    signalumGear: {
      inputs: [{ item: mc.sand }, { item: tf.signalumGear }],
      outputs: [
        { item: tf.signalumIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    signalumPlate: {
      inputs: [{ item: mc.sand }, { item: tf.signalumPlate }],
      outputs: [{ item: tf.signalumIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    silverAxe: {
      inputs: [{ item: mc.sand }, { item: tf.silverAxe }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverBoots: {
      inputs: [{ item: mc.sand }, { item: tf.silverBoots }],
      outputs: [
        { item: tf.silverIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    silverChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.silverChestplate }],
      outputs: [
        { item: tf.silverIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    silverExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.silverExcavator }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.silverFishingRod }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverGear: {
      inputs: [{ item: mc.sand }, { item: tf.silverGear }],
      outputs: [
        { item: tf.silverIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    silverHammer: {
      inputs: [{ item: mc.sand }, { item: tf.silverHammer }],
      outputs: [
        { item: tf.silverIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    silverHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.silverHelmet }],
      outputs: [
        { item: tf.silverIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    silverHoe: {
      inputs: [{ item: mc.sand }, { item: tf.silverHoe }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.silverHorseArmor }],
      outputs: [
        { item: tf.silverIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    silverLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.silverLeggings }],
      outputs: [
        { item: tf.silverIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    silverPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.silverPickaxe }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverPlate: {
      inputs: [{ item: mc.sand }, { item: tf.silverPlate }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    silverReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.silverReinforcedBow }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverShears: {
      inputs: [{ item: mc.sand }, { item: tf.silverShears }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverShield: {
      inputs: [{ item: mc.sand }, { item: tf.silverShield }],
      outputs: [
        { item: tf.silverIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    silverShovel: {
      inputs: [{ item: mc.sand }, { item: tf.silverShovel }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverSickle: {
      inputs: [{ item: mc.sand }, { item: tf.silverSickle }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    silverSword: {
      inputs: [{ item: mc.sand }, { item: tf.silverSword }],
      outputs: [{ item: tf.silverIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    slightlyDamagedAnvil: {
      inputs: [{ item: mc.sand }, { item: mc.slightlyDamagedAnvil }],
      outputs: [
        { item: mc.ironIngot, amount: 23 },
        { item: tf.slag, chance: 75 },
      ],
      energy: 4_000,
    },
    steelAxe: {
      inputs: [{ item: mc.sand }, { item: tf.steelAxe }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelBoots: {
      inputs: [{ item: mc.sand }, { item: tf.steelBoots }],
      outputs: [
        { item: tf.steelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    steelChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.steelChestplate }],
      outputs: [
        { item: tf.steelIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    steelExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.steelExcavator }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.steelFishingRod }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelGear: {
      inputs: [{ item: mc.sand }, { item: tf.steelGear }],
      outputs: [
        { item: tf.steelIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    steelHammer: {
      inputs: [{ item: mc.sand }, { item: tf.steelHammer }],
      outputs: [
        { item: tf.steelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    steelHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.steelHelmet }],
      outputs: [
        { item: tf.steelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    steelHoe: {
      inputs: [{ item: mc.sand }, { item: tf.steelHoe }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.steelHorseArmor }],
      outputs: [
        { item: tf.steelIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    steelLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.steelLeggings }],
      outputs: [
        { item: tf.steelIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    steelPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.steelPickaxe }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelPlate: {
      inputs: [{ item: mc.sand }, { item: tf.steelPlate }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    steelReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.steelReinforcedBow }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelShears: {
      inputs: [{ item: mc.sand }, { item: tf.steelShears }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelShield: {
      inputs: [{ item: mc.sand }, { item: tf.steelShield }],
      outputs: [
        { item: tf.steelIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    steelShovel: {
      inputs: [{ item: mc.sand }, { item: tf.steelShovel }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelSickle: {
      inputs: [{ item: mc.sand }, { item: tf.steelSickle }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    steelSword: {
      inputs: [{ item: mc.sand }, { item: tf.steelSword }],
      outputs: [{ item: tf.steelIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinAxe: {
      inputs: [{ item: mc.sand }, { item: tf.tinAxe }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinBoots: {
      inputs: [{ item: mc.sand }, { item: tf.tinBoots }],
      outputs: [
        { item: tf.tinIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    tinChestplate: {
      inputs: [{ item: mc.sand }, { item: tf.tinChestplate }],
      outputs: [
        { item: tf.tinIngot, amount: 4 },
        { item: tf.slag, chance: 25 },
      ],
      energy: 6_000,
    },
    tinExcavator: {
      inputs: [{ item: mc.sand }, { item: tf.tinExcavator }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinFishingRod: {
      inputs: [{ item: mc.sand }, { item: tf.tinFishingRod }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinGear: {
      inputs: [{ item: mc.sand }, { item: tf.tinGear }],
      outputs: [
        { item: tf.tinIngot, amount: 4 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 3_000,
    },
    tinHammer: {
      inputs: [{ item: mc.sand }, { item: tf.tinHammer }],
      outputs: [
        { item: tf.tinIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    tinHelmet: {
      inputs: [{ item: mc.sand }, { item: tf.tinHelmet }],
      outputs: [
        { item: tf.tinIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    tinHoe: {
      inputs: [{ item: mc.sand }, { item: tf.tinHoe }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinHorseArmor: {
      inputs: [{ item: mc.sand }, { item: tf.tinHorseArmor }],
      outputs: [
        { item: tf.tinIngot, amount: 2 },
        { item: tf.slag, chance: 15 },
      ],
      energy: 6_000,
    },
    tinLeggings: {
      inputs: [{ item: mc.sand }, { item: tf.tinLeggings }],
      outputs: [
        { item: tf.tinIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    tinPickaxe: {
      inputs: [{ item: mc.sand }, { item: tf.tinPickaxe }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinPlate: {
      inputs: [{ item: mc.sand }, { item: tf.tinPlate }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 2_000,
    },
    tinReinforcedBow: {
      inputs: [{ item: mc.sand }, { item: tf.tinReinforcedBow }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinShears: {
      inputs: [{ item: mc.sand }, { item: tf.tinShears }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinShield: {
      inputs: [{ item: mc.sand }, { item: tf.tinShield }],
      outputs: [
        { item: tf.tinIngot, amount: 3 },
        { item: tf.slag, chance: 20 },
      ],
      energy: 6_000,
    },
    tinShovel: {
      inputs: [{ item: mc.sand }, { item: tf.tinShovel }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinSickle: {
      inputs: [{ item: mc.sand }, { item: tf.tinSickle }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    tinSword: {
      inputs: [{ item: mc.sand }, { item: tf.tinSword }],
      outputs: [{ item: tf.tinIngot }, { item: tf.slag, chance: 10 }],
      energy: 6_000,
    },
    veryDamagedAnvil: {
      inputs: [{ item: mc.sand }, { item: mc.veryDamagedAnvil }],
      outputs: [
        { item: mc.ironIngot, amount: 15 },
        { item: tf.slag, chance: 100 },
      ],
      energy: 4_000,
    },
    weightedPressurePlateHeavy: {
      inputs: [{ item: mc.sand }, { item: mc.weightedPressurePlateHeavy }],
      outputs: [
        { item: mc.ironIngot, amount: 2 },
        { item: tf.slag, chance: 10 },
      ],
      energy: 4_000,
    },
    weightedPressurePlateLight: {
      inputs: [{ item: mc.sand }, { item: mc.weightedPressurePlateLight }],
      outputs: [
        { item: mc.goldIngot, amount: 2 },
        { item: tf.slag, chance: 10 },
      ],
      energy: 4_000,
    },
  },
  steelIngot: {
    ironIngotAndCoalCoke: {
      inputs: [{ item: mc.ironIngot }, { item: tf.coalCoke }],
      outputs: [{ item: tf.steelIngot }],
      energy: 2_400,
    },
    ironIngotAndPulverizedCharcoal: {
      inputs: [{ item: mc.ironIngot }, { item: tf.pulverizedCharcoal, amount: 4 }],
      outputs: [{ item: tf.steelIngot }],
      energy: 4_400,
    },
    ironIngotAndPulverizedCoal: {
      inputs: [{ item: mc.ironIngot }, { item: tf.pulverizedCoal, amount: 4 }],
      outputs: [{ item: tf.steelIngot }],
      energy: 4_400,
    },
    pulverizedIronAndCoalCoke: {
      inputs: [{ item: tf.pulverizedIron }, { item: tf.coalCoke }],
      outputs: [{ item: tf.steelIngot }],
      energy: 2_000,
    },
    pulverizedIronAndPulverizedCharcoal: {
      inputs: [{ item: tf.pulverizedIron }, { item: tf.pulverizedCharcoal, amount: 4 }],
      outputs: [{ item: tf.steelIngot }],
      energy: 4_000,
    },
    pulverizedIronAndPulverizedCoal: {
      inputs: [{ item: tf.pulverizedIron }, { item: tf.pulverizedCoal, amount: 4 }],
      outputs: [{ item: tf.steelIngot }],
      energy: 4_000,
    },
  },
  stoneBricks: {
    inputs: [{ item: mc.sand }, { item: mc.cobblestone, amount: 2 }],
    outputs: [{ item: mc.stoneBricks }, { item: tf.slag, chance: 100 }],
    energy: 4_000,
  },
});

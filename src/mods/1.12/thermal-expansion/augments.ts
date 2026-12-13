import type { Augment } from '../../types.ts';
import te from './items.ts';

export default {
  machinePower: {
    name: 'Auxiliary Reception Coil',
    item: te.augmentAuxiliaryReceptionCoil,
    stackable: true,
    description:
      'Maximum power usage is increased, speeding up the machine, but each operation uses more energy in total.',
  },
  machineSecondary: {
    name: 'Auxiliary Sieve',
    item: te.augmentAuxiliarySieve,
    stackable: true,
    description: 'Secondary products are produced more often, but each operation uses more energy.',
  },
  machineSecondaryNull: {
    name: 'Nullification Chamber',
    item: te.augmentNullificationChamber,
    description:
      'Excess secondary products are destroyed when their output is full, instead of stopping the machine.',
  },
  machineFurnaceFood: {
    name: 'Trivection Chamber',
    item: te.augmentTrivectionChamber,
    specialization: true,
    description:
      'Raw <a href="https://minecraft.wiki/w/Food">food</a> yields more cooked food, but nothing else can be processed and each operation uses much more energy.',
  },
  machineFurnaceOre: {
    name: 'Flux Anodizers',
    item: te.augmentFluxAnodizers,
    specialization: true,
    description:
      'Ores are processed more efficiently, but nothing else can be processed and each operation uses much more energy.',
  },
  machineFurnacePyrolysis: {
    name: 'Pyrolytic Conversion',
    item: te.augmentPyrolyticConversion,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/coal-coke/">Coal coke</a>, <a href="https://minecraft.wiki/w/Charcoal">charcoal</a> and <a href="/docs/1.12/thermal/creosote-oil/">creosote oil</a> can be produced, but nothing else can be processed and the furnace runs much slower.',
  },
  machinePulverizerPetrotheum: {
    name: 'Tectonic Initiator',
    item: te.augmentTectonicInitiator,
    specialization: true,
    description:
      'Ores are processed more efficiently using <a href="/docs/1.12/thermal/tectonic-petrotheum/">tectonic petrotheum</a>, but each operation uses much more energy.',
  },
  machineSawmillTapper: {
    name: 'Resin Funnel',
    item: te.augmentResinFunnel,
    specialization: true,
    description:
      'Fluids such as <a href="/docs/1.12/thermal/resin/">resin</a> and <a href="/docs/1.12/thermal/sap/">sap</a> are extracted from <a href="https://minecraft.wiki/w/Log">wood</a> when processed, but each operation uses much more energy.',
  },
  machineSmelterFlux: {
    name: 'Metallurgical Recovery',
    item: te.augmentMetallurgicalRecovery,
    stackable: true,
    description:
      'Metallurgical fluxes (such as <a href="https://minecraft.wiki/w/Sand">sand</a> and <a href="/docs/1.12/thermal/rich-slag/">rich slag</a>) have a chance of not being consumed, but each operation uses more energy.',
  },
  machineSmelterPyrotheum: {
    name: 'Pyro-Concentrator',
    item: te.augmentPyroConcentrator,
    specialization: true,
    description:
      'Ores are processed more efficiently using <a href="/docs/1.12/thermal/blazing-pyrotheum/">blazing pyrotheum</a>, but each operation uses much more energy.',
  },
  machineInsolatorFertilizer: {
    name: 'Nutrient Recovery',
    item: te.augmentNutrientRecovery,
    stackable: true,
    description:
      'Fertilizer has a chance of not being consumed, but each operation uses more energy.',
  },
  machineInsolatorTree: {
    name: 'Sapling Infuser',
    item: te.augmentSaplingInfuser,
    description:
      '<a href="https://minecraft.wiki/w/Sapling">Saplings</a> can be processed to produce <a href="https://minecraft.wiki/w/Log">wood</a>.',
  },
  machineInsolatorMonoculture: {
    name: 'Monoculture Cycle',
    item: te.augmentMonocultureCycle,
    specialization: true,
    description:
      'Non-fertilizer inputs (like seeds) are no longer consumed, but fewer seeds are produced and each operation uses much more energy.',
  },
  machineCompactorCoin: {
    name: 'Numismatic Press',
    item: te.augmentNumismaticPress,
    specialization: true,
    description: 'Coins are produced instead of plates.',
  },
  machineCompactorGear: {
    name: 'Gearworking Die',
    item: te.augmentGearworkingDie,
    specialization: true,
    description: 'Gears are produced instead of plates.',
  },
  machineCrucibleLava: {
    name: 'Pyroconvective Loop',
    item: te.augmentPyroconvectiveLoop,
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Lava">Lava</a> is produced much faster, but nothing else can be produced.',
  },
  machineRefineryFossil: {
    name: 'Reflux Column',
    item: te.augmentRefluxColumn,
    specialization: true,
    description:
      'Fossil fuels are processed more efficiently, but each operation uses twice as much energy.',
  },
  machineRefineryPotion: {
    name: 'Alchemical Retort',
    item: te.augmentAlchemicalRetort,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/potion-fluid/">Fluid potions</a> can be refined to a higher potency level, but nothing else can be processed.',
  },
  machineChargerThroughput: {
    name: 'Flux Linkage Concentrator',
    item: te.augmentFluxLinkageConcentrator,
    specialization: true,
    description:
      'Items that hold <a href="/faq/#what-is-redstone-flux-rf">Redstone Flux</a> are charged much faster, up to their own maximum charging rate.',
  },
  machineChargerRepair: {
    name: 'Flux Reconstruction',
    item: te.augmentFluxReconstruction,
    specialization: true,
    description:
      'Damaged items can be repaired using <a href="/docs/1.12/thermal/essence-of-knowledge/">essence of knowledge</a>, but items can no longer be charged.',
  },
  machineChargerWireless: {
    name: 'Parabolic Flux Coupling',
    item: te.augmentParabolicFluxCoupling,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/flux-capacitor/">Flux capacitors</a> of nearby players are recharged wirelessly, but items can no longer be charged or processed directly.',
  },
  machineCentrifugeMobs: {
    name: 'Enstabulation Apparatus',
    item: te.augmentEnstabulationApparatus,
    specialization: true,
    description:
      'Filled <a href="/docs/1.12/thermal/morb/">morbs</a> can be processed into <a href="https://minecraft.wiki/w/Mob">mob</a> drops and <a href="/docs/1.12/thermal/essence-of-knowledge/">essence of knowledge</a>, but nothing else can be processed.',
  },
  machineCrafterInput: {
    name: 'Pattern Validation',
    item: te.augmentPatternValidation,
    description:
      'Auto-input can be enabled, with two input slots designated for each crafting slot.',
  },
  machineCrafterTank: {
    name: 'Fluidic Fabrication',
    item: te.augmentFluidicFabrication,
    description:
      'Adds an input tank to use for crafting recipes that include a fluid, such as a filled <a href="https://minecraft.wiki/w/Bucket">bucket</a>.',
  },
  machineBrewerReagent: {
    name: 'Reagent Recovery',
    item: te.augmentReagentRecovery,
    stackable: true,
    description:
      'Reagents (<a href="https://minecraft.wiki/w/Brewing">brewing</a> ingredients) have a chance of not being consumed, but each operation uses more energy.',
  },
  machineExtruderNoWater: {
    name: 'Pyroclastic Injection',
    item: te.augmentPyroclasticInjection,
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Water">Water</a> is no longer needed, only <a href="https://minecraft.wiki/w/Lava">lava</a>.',
  },
  machineExtruderSedimentary: {
    name: 'Clastic Deposition',
    item: te.augmentClasticDeposition,
    specialization: true,
    description:
      'Sedimentary rock (such as <a href="https://minecraft.wiki/w/Sand">sand</a> or <a href="https://minecraft.wiki/w/Gravel">gravel</a>) is produced instead of igneous rock.',
  },
  dynamoPower: {
    name: 'Auxiliary Transmission Coil',
    item: te.augmentAuxiliaryTransmissionCoil,
    stackable: true,
    description: 'Maximum power output is increased, speeding up the dynamo.',
  },
  dynamoEfficiency: {
    name: 'Fuel Catalyzer',
    item: te.augmentFuelCatalyzer,
    stackable: true,
    description: 'More energy is generated per unit of fuel.',
  },
  dynamoCoilDuct: {
    name: 'Transmission Coil Ducting',
    item: te.augmentTransmissionCoilDucting,
    description: 'Items and fluids can pass through the coil, which normally only emits energy.',
  },
  dynamoThrottle: {
    name: 'Excitation Field Limiter',
    item: te.augmentExcitationFieldLimiter,
    description:
      'Prevents energy loss when the dynamo cannot emit the energy it generates, by lowering its minimum power output to zero.',
  },
  dynamoBoiler: {
    name: 'Boiler Conversion',
    item: te.augmentBoilerConversion,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/steam/">Steam</a> is produced instead of <a href="/faq/#what-is-redstone-flux-rf">Redstone Flux</a>, yielding more energy per unit of fuel through a <a href="/docs/1.12/thermal/augment-turbine-conversion/">turbine conversion</a>, but the dynamo always runs at maximum output.',
  },
  dynamoSteamTurbine: {
    name: 'Turbine Conversion',
    item: te.augmentTurbineConversion,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/steam/">Steam</a> from an external source is used instead of water and solid fuel, and maximum power output is greatly increased.',
  },
  dynamoMagmaticCoolant: {
    name: 'Isentropic Reservoir',
    item: te.augmentIsentropicReservoir,
    specialization: true,
    description:
      'Maximum power output is greatly increased and more energy is generated per unit of fuel, but <a href="/docs/1.12/thermal/coolants/">coolant</a> is required alongside fuel.',
  },
  dynamoCompressionCoolant: {
    name: 'Closed-Loop Cooling',
    item: te.augmentClosedLoopCooling,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/coolants/">Coolant</a> is no longer consumed, as long as the dynamo contains at least some.',
  },
  dynamoCompressionFuel: {
    name: 'Ignition Plugs',
    item: te.augmentIgnitionPlugs,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/refined-fuel/">Refined fuel</a> generates more energy per unit and maximum power output is greatly increased, but nothing else can be used as fuel.',
  },
  dynamoCompressionBiofuel: {
    name: 'Agitative Manifold',
    item: te.augmentAgitativeManifold,
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal/grassoline/">Grassoline</a> generates more energy per unit and maximum power output is greatly increased, but nothing else can be used as fuel.',
  },
  dynamoReactantElemental: {
    name: 'Elemental Catalyzer',
    item: te.augmentElementalCatalyzer,
    specialization: true,
    description:
      'Elemental reactions (like between <a href="/docs/1.12/thermal/blazing-pyrotheum/">blazing pyrotheum</a> and <a href="/docs/1.12/thermal/cryotheum-dust/">cryotheum dust</a>) generate more energy and maximum power output is greatly increased, but no other reactions can be used.',
  },
  dynamoEnervationEnchant: {
    name: 'Disjunctive Extraction',
    item: te.augmentDisjunctiveExtraction,
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Enchantment">Enchanted</a> items can be used as fuel and maximum power output is greatly increased, but nothing else can be used.',
  },
  dynamoNumismaticGem: {
    name: 'Lapidary Calibration',
    item: te.augmentLapidaryCalibration,
    specialization: true,
    description:
      'Gemstones can be used as fuel, maximum power output is greatly increased and more energy is generated per unit, but coins can no longer be used.',
  },
} satisfies Record<string, Augment>;

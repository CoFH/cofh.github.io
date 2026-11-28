import type { Augment } from '../../types.ts';
import te from './items.ts';

export default {
  machinePower: {
    name: 'Auxiliary Reception Coil',
    item: te.augmentAuxiliaryReceptionCoil,
    url: 'augment-auxiliary-reception-coil/',
    stackable: true,
    description:
      'Maximum power usage is increased, speeding up the machine, but each operation uses more energy in total.',
  },
  machineSecondary: {
    name: 'Auxiliary Sieve',
    item: te.augmentAuxiliarySieve,
    url: 'augment-auxiliary-sieve/',
    stackable: true,
    description: 'Secondary products are produced more often, but each operation uses more energy.',
  },
  machineSecondaryNull: {
    name: 'Nullification Chamber',
    item: te.augmentNullificationChamber,
    url: 'augment-nullification-chamber/',
    description:
      'Excess secondary products are destroyed when their output is full, instead of stopping the machine.',
  },
  machineFurnaceFood: {
    name: 'Trivection Chamber',
    item: te.augmentTrivectionChamber,
    url: 'augment-trivection-chamber/',
    specialization: true,
    description:
      'Raw <a href="https://minecraft.wiki/w/Food">food</a> yields more cooked food, but nothing else can be processed and each operation uses much more energy.',
  },
  machineFurnaceOre: {
    name: 'Flux Anodizers',
    item: te.augmentFluxAnodizers,
    url: 'augment-flux-anodizers/',
    specialization: true,
    description:
      'Ores are processed more efficiently, but nothing else can be processed and each operation uses much more energy.',
  },
  machineFurnacePyrolysis: {
    name: 'Pyrolytic Conversion',
    item: te.augmentPyrolyticConversion,
    url: 'augment-pyrolytic-conversion/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/coal-coke/">Coal coke</a>, <a href="https://minecraft.wiki/w/Charcoal">charcoal</a> and <a href="/docs/1.12/thermal-foundation/creosote-oil/">creosote oil</a> can be produced, but nothing else can be processed and the furnace runs much slower.',
  },
  machinePulverizerPetrotheum: {
    name: 'Tectonic Initiator',
    item: te.augmentTectonicInitiator,
    url: 'augment-tectonic-initiator/',
    specialization: true,
    description:
      'Ores are processed more efficiently using <a href="/docs/1.12/thermal-foundation/tectonic-petrotheum/">tectonic petrotheum</a>, but each operation uses much more energy.',
  },
  machineSawmillTapper: {
    name: 'Resin Funnel',
    item: te.augmentResinFunnel,
    url: 'augment-resin-funnel/',
    specialization: true,
    description:
      'Fluids such as <a href="/docs/1.12/thermal-foundation/resin/">resin</a> and <a href="/docs/1.12/thermal-foundation/sap/">sap</a> are extracted from <a href="https://minecraft.wiki/w/Log">wood</a> when processed, but each operation uses much more energy.',
  },
  machineSmelterFlux: {
    name: 'Metallurgical Recovery',
    item: te.augmentMetallurgicalRecovery,
    url: 'augment-metallurgical-recovery/',
    stackable: true,
    description:
      'Metallurgical fluxes (such as <a href="https://minecraft.wiki/w/Sand">sand</a> and <a href="/docs/1.12/thermal-foundation/rich-slag/">rich slag</a>) have a chance of not being consumed, but each operation uses more energy.',
  },
  machineSmelterPyrotheum: {
    name: 'Pyro-Concentrator',
    item: te.augmentPyroConcentrator,
    url: 'augment-pyro-concentrator/',
    specialization: true,
    description:
      'Ores are processed more efficiently using <a href="/docs/1.12/thermal-foundation/blazing-pyrotheum/">blazing pyrotheum</a>, but each operation uses much more energy.',
  },
  machineInsolatorFertilizer: {
    name: 'Nutrient Recovery',
    item: te.augmentNutrientRecovery,
    url: 'augment-nutrient-recovery/',
    stackable: true,
    description:
      'Fertilizer has a chance of not being consumed, but each operation uses more energy.',
  },
  machineInsolatorTree: {
    name: 'Sapling Infuser',
    item: te.augmentSaplingInfuser,
    url: 'augment-sapling-infuser/',
    description:
      '<a href="https://minecraft.wiki/w/Sapling">Saplings</a> can be processed to produce <a href="https://minecraft.wiki/w/Log">wood</a>.',
  },
  machineInsolatorMonoculture: {
    name: 'Monoculture Cycle',
    item: te.augmentMonocultureCycle,
    url: 'augment-monoculture-cycle/',
    specialization: true,
    description:
      'Non-fertilizer inputs (like seeds) are no longer consumed, but fewer seeds are produced and each operation uses much more energy.',
  },
  machineCompactorCoin: {
    name: 'Numismatic Press',
    item: te.augmentNumismaticPress,
    url: 'augment-numismatic-press/',
    specialization: true,
    description: 'Coins are produced instead of plates.',
  },
  machineCompactorGear: {
    name: 'Gearworking Die',
    item: te.augmentGearworkingDie,
    url: 'augment-gearworking-die/',
    specialization: true,
    description: 'Gears are produced instead of plates.',
  },
  machineCrucibleLava: {
    name: 'Pyroconvective Loop',
    item: te.augmentPyroconvectiveLoop,
    url: 'augment-pyroconvective-loop/',
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Lava">Lava</a> is produced much faster, but nothing else can be produced.',
  },
  machineRefineryFossil: {
    name: 'Reflux Column',
    item: te.augmentRefluxColumn,
    url: 'augment-reflux-column/',
    specialization: true,
    description:
      'Fossil fuels are processed more efficiently, but each operation uses twice as much energy.',
  },
  machineRefineryPotion: {
    name: 'Alchemical Retort',
    item: te.augmentAlchemicalRetort,
    url: 'augment-alchemical-retort/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/potion-fluid/">Fluid potions</a> can be refined to a higher potency level, but nothing else can be processed.',
  },
  machineChargerThroughput: {
    name: 'Flux Linkage Concentrator',
    item: te.augmentFluxLinkageConcentrator,
    url: 'augment-flux-linkage-concentrator/',
    specialization: true,
    description:
      'Items that hold <a href="/faq/#what-is-redstone-flux-rf">Redstone Flux</a> are charged much faster, up to their own maximum charging rate.',
  },
  machineChargerRepair: {
    name: 'Flux Reconstruction',
    item: te.augmentFluxReconstruction,
    url: 'augment-flux-reconstruction/',
    specialization: true,
    description:
      'Damaged items can be repaired using <a href="/docs/1.12/thermal-foundation/essence-of-knowledge/">essence of knowledge</a>, but items can no longer be charged.',
  },
  machineChargerWireless: {
    name: 'Parabolic Flux Coupling',
    item: te.augmentParabolicFluxCoupling,
    url: 'augment-parabolic-flux-coupling/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-expansion/flux-capacitor/">Flux capacitors</a> of nearby players are recharged wirelessly, but items can no longer be charged or processed directly.',
  },
  machineCentrifugeMobs: {
    name: 'Enstabulation Apparatus',
    item: te.augmentEnstabulationApparatus,
    url: 'augment-enstabulation-apparatus/',
    specialization: true,
    description:
      'Filled <a href="/docs/1.12/thermal-expansion/morb/">morbs</a> can be processed into <a href="https://minecraft.wiki/w/Mob">mob</a> drops and <a href="/docs/1.12/thermal-foundation/essence-of-knowledge/">essence of knowledge</a>, but nothing else can be processed.',
  },
  machineCrafterInput: {
    name: 'Pattern Validation',
    item: te.augmentPatternValidation,
    url: 'augment-pattern-validation/',
    description:
      'Auto-input can be enabled, with two input slots designated for each crafting slot.',
  },
  machineCrafterTank: {
    name: 'Fluidic Fabrication',
    item: te.augmentFluidicFabrication,
    url: 'augment-fluidic-fabrication/',
    description:
      'Adds an input tank to use for crafting recipes that include a fluid, such as a filled <a href="https://minecraft.wiki/w/Bucket">bucket</a>.',
  },
  machineBrewerReagent: {
    name: 'Reagent Recovery',
    item: te.augmentReagentRecovery,
    url: 'augment-reagent-recovery/',
    stackable: true,
    description:
      'Reagents (<a href="https://minecraft.wiki/w/Brewing">brewing</a> ingredients) have a chance of not being consumed, but each operation uses more energy.',
  },
  machineExtruderNoWater: {
    name: 'Pyroclastic Injection',
    item: te.augmentPyroclasticInjection,
    url: 'augment-pyroclastic-injection/',
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Water">Water</a> is no longer needed, only <a href="https://minecraft.wiki/w/Lava">lava</a>.',
  },
  machineExtruderSedimentary: {
    name: 'Clastic Deposition',
    item: te.augmentClasticDeposition,
    url: 'augment-clastic-deposition/',
    specialization: true,
    description:
      'Sedimentary rock (such as <a href="https://minecraft.wiki/w/Sand">sand</a> or <a href="https://minecraft.wiki/w/Gravel">gravel</a>) is produced instead of igneous rock.',
  },
  dynamoPower: {
    name: 'Auxiliary Transmission Coil',
    item: te.augmentAuxiliaryTransmissionCoil,
    url: 'augment-auxiliary-transmission-coil/',
    stackable: true,
    description: 'Maximum power output is increased, speeding up the dynamo.',
  },
  dynamoEfficiency: {
    name: 'Fuel Catalyzer',
    item: te.augmentFuelCatalyzer,
    url: 'augment-fuel-catalyzer/',
    stackable: true,
    description: 'More energy is generated per unit of fuel.',
  },
  dynamoCoilDuct: {
    name: 'Transmission Coil Ducting',
    item: te.augmentTransmissionCoilDucting,
    url: 'augment-transmission-coil-ducting/',
    description: 'Items and fluids can pass through the coil, which normally only emits energy.',
  },
  dynamoThrottle: {
    name: 'Excitation Field Limiter',
    item: te.augmentExcitationFieldLimiter,
    url: 'augment-excitation-field-limiter/',
    description:
      'Prevents energy loss when the dynamo cannot emit the energy it generates, by lowering its minimum power output to zero.',
  },
  dynamoBoiler: {
    name: 'Boiler Conversion',
    item: te.augmentBoilerConversion,
    url: 'augment-boiler-conversion/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/steam/">Steam</a> is produced instead of <a href="/faq/#what-is-redstone-flux-rf">Redstone Flux</a>, yielding more energy per unit of fuel through a <a href="/docs/1.12/thermal-expansion/augment-turbine-conversion/">turbine conversion</a>, but the dynamo always runs at maximum output.',
  },
  dynamoSteamTurbine: {
    name: 'Turbine Conversion',
    item: te.augmentTurbineConversion,
    url: 'augment-turbine-conversion/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/steam/">Steam</a> from an external source is used instead of water and solid fuel, and maximum power output is greatly increased.',
  },
  dynamoMagmaticCoolant: {
    name: 'Isentropic Reservoir',
    item: te.augmentIsentropicReservoir,
    url: 'augment-isentropic-reservoir/',
    specialization: true,
    description:
      'Maximum power output is greatly increased and more energy is generated per unit of fuel, but <a href="/docs/1.12/thermal-expansion/coolants/">coolant</a> is required alongside fuel.',
  },
  dynamoCompressionCoolant: {
    name: 'Closed-Loop Cooling',
    item: te.augmentClosedLoopCooling,
    url: 'augment-closed-loop-cooling/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-expansion/coolants/">Coolant</a> is no longer consumed, as long as the dynamo contains at least some.',
  },
  dynamoCompressionFuel: {
    name: 'Ignition Plugs',
    item: te.augmentIgnitionPlugs,
    url: 'augment-ignition-plugs/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/refined-fuel/">Refined fuel</a> generates more energy per unit and maximum power output is greatly increased, but nothing else can be used as fuel.',
  },
  dynamoCompressionBiofuel: {
    name: 'Agitative Manifold',
    item: te.augmentAgitativeManifold,
    url: 'augment-agitative-manifold/',
    specialization: true,
    description:
      '<a href="/docs/1.12/thermal-foundation/grassoline/">Grassoline</a> generates more energy per unit and maximum power output is greatly increased, but nothing else can be used as fuel.',
  },
  dynamoReactantElemental: {
    name: 'Elemental Catalyzer',
    item: te.augmentElementalCatalyzer,
    url: 'augment-elemental-catalyzer/',
    specialization: true,
    description:
      'Elemental reactions (like between <a href="/docs/1.12/thermal-foundation/blazing-pyrotheum/">blazing pyrotheum</a> and <a href="/docs/1.12/thermal-foundation/cryotheum-dust/">cryotheum dust</a>) generate more energy and maximum power output is greatly increased, but no other reactions can be used.',
  },
  dynamoEnervationEnchant: {
    name: 'Disjunctive Extraction',
    item: te.augmentDisjunctiveExtraction,
    url: 'augment-disjunctive-extraction/',
    specialization: true,
    description:
      '<a href="https://minecraft.wiki/w/Enchantment">Enchanted</a> items can be used as fuel and maximum power output is greatly increased, but nothing else can be used.',
  },
  dynamoNumismaticGem: {
    name: 'Lapidary Calibration',
    item: te.augmentLapidaryCalibration,
    url: 'augment-lapidary-calibration/',
    specialization: true,
    description:
      'Gemstones can be used as fuel, maximum power output is greatly increased and more energy is generated per unit, but coins can no longer be used.',
  },
} satisfies Record<string, Augment>;

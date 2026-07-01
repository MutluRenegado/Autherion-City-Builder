/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RecipeConfig {
  id: string;
  name: string;
  inputs: { resourceId: string; amount: number }[];
  outputs: { resourceId: string; amount: number }[];
  productionTime: number; // in ticks or ms
}

export const RECIPES: Record<string, RecipeConfig> = {
  // Gathering
  ChopWood: {
    id: 'ChopWood',
    name: 'Chop Wood',
    inputs: [],
    outputs: [{ resourceId: 'Wood', amount: 5 }],
    productionTime: 5000
  },
  MineStone: {
    id: 'MineStone',
    name: 'Mine Stone',
    inputs: [],
    outputs: [{ resourceId: 'Stone', amount: 3 }],
    productionTime: 6000
  },
  MineIron: {
    id: 'MineIron',
    name: 'Mine Iron',
    inputs: [],
    outputs: [{ resourceId: 'IronOre', amount: 2 }],
    productionTime: 8000
  },
  FarmGrain: {
    id: 'FarmGrain',
    name: 'Grow Grain',
    inputs: [{ resourceId: 'Water', amount: 2 }],
    outputs: [{ resourceId: 'Grain', amount: 10 }],
    productionTime: 10000
  },
  PumpWater: {
    id: 'PumpWater',
    name: 'Pump Water',
    inputs: [],
    outputs: [{ resourceId: 'Water', amount: 20 }],
    productionTime: 2000
  },

  // Processing
  ChopFirewood: {
    id: 'ChopFirewood',
    name: 'Make Firewood',
    inputs: [{ resourceId: 'Wood', amount: 1 }],
    outputs: [{ resourceId: 'Firewood', amount: 3 }],
    productionTime: 3000
  },
  Milling: {
    id: 'Milling',
    name: 'Mill Flour',
    inputs: [{ resourceId: 'Grain', amount: 3 }],
    outputs: [{ resourceId: 'Flour', amount: 2 }],
    productionTime: 4000
  },
  Baking: {
    id: 'Baking',
    name: 'Bake Bread',
    inputs: [
      { resourceId: 'Flour', amount: 2 },
      { resourceId: 'Water', amount: 1 },
      { resourceId: 'Firewood', amount: 1 }
    ],
    outputs: [{ resourceId: 'Bread', amount: 5 }],
    productionTime: 6000
  },
  MakeHandTools: {
    id: 'MakeHandTools',
    name: 'Craft Hand Tools',
    inputs: [{ resourceId: 'Wood', amount: 2 }, { resourceId: 'Stone', amount: 1 }],
    outputs: [{ resourceId: 'HandTools', amount: 1 }],
    productionTime: 8000
  },
  MakeIronTools: {
    id: 'MakeIronTools',
    name: 'Forge Iron Tools',
    inputs: [{ resourceId: 'IronOre', amount: 3 }, { resourceId: 'Coal', amount: 2 }],
    outputs: [{ resourceId: 'IronTools', amount: 2 }],
    productionTime: 12000
  }
};

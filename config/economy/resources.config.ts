/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ResourceCategory {
  Natural = 'Natural',
  Food = 'Food',
  Processed = 'Processed',
  Luxury = 'Luxury',
  Military = 'Military'
}

export interface ResourceConfig {
  id: string;
  name: string;
  category: ResourceCategory;
  baseValue: number;
  weight: number;      // Determines storage required
  volatility: number;  // How fast price changes (0.1 to 1.0)
}

export const RESOURCES: Record<string, ResourceConfig> = {
  // Natural
  Wood: { id: 'Wood', name: 'Wood', category: ResourceCategory.Natural, baseValue: 5, weight: 1.0, volatility: 0.2 },
  Stone: { id: 'Stone', name: 'Stone', category: ResourceCategory.Natural, baseValue: 8, weight: 2.0, volatility: 0.1 },
  Coal: { id: 'Coal', name: 'Coal', category: ResourceCategory.Natural, baseValue: 12, weight: 1.5, volatility: 0.3 },
  IronOre: { id: 'IronOre', name: 'Iron Ore', category: ResourceCategory.Natural, baseValue: 15, weight: 2.5, volatility: 0.3 },
  Water: { id: 'Water', name: 'Water', category: ResourceCategory.Natural, baseValue: 1, weight: 0.5, volatility: 0.1 },
  Firewood: { id: 'Firewood', name: 'Firewood', category: ResourceCategory.Natural, baseValue: 3, weight: 0.8, volatility: 0.2 },

  // Food
  Grain: { id: 'Grain', name: 'Grain', category: ResourceCategory.Food, baseValue: 4, weight: 0.5, volatility: 0.4 },
  Fish: { id: 'Fish', name: 'Fish', category: ResourceCategory.Food, baseValue: 10, weight: 0.8, volatility: 0.5 },
  Meat: { id: 'Meat', name: 'Meat', category: ResourceCategory.Food, baseValue: 20, weight: 1.0, volatility: 0.5 },
  Bread: { id: 'Bread', name: 'Bread', category: ResourceCategory.Food, baseValue: 25, weight: 0.5, volatility: 0.2 },
  Flour: { id: 'Flour', name: 'Flour', category: ResourceCategory.Processed, baseValue: 12, weight: 0.5, volatility: 0.3 },

  // Processed
  IronTools: { id: 'IronTools', name: 'Iron Tools', category: ResourceCategory.Processed, baseValue: 45, weight: 1.0, volatility: 0.2 },
  HandTools: { id: 'HandTools', name: 'Hand Tools', category: ResourceCategory.Processed, baseValue: 20, weight: 0.5, volatility: 0.2 },
  Steel: { id: 'Steel', name: 'Steel', category: ResourceCategory.Processed, baseValue: 80, weight: 3.0, volatility: 0.4 },
  
  // Luxury & Military (Stubs for future)
  Furniture: { id: 'Furniture', name: 'Furniture', category: ResourceCategory.Luxury, baseValue: 120, weight: 2.0, volatility: 0.6 },
  Weapons: { id: 'Weapons', name: 'Weapons', category: ResourceCategory.Military, baseValue: 250, weight: 1.5, volatility: 0.8 },
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BuildingType } from '../../types';

export interface IndustryConfig {
  buildingType: BuildingType;
  defaultRecipeId: string;
  workersRequired: number;
  maxStorage: number; // Max total weight of inputs/outputs it can buffer locally
}

// We will update BuildingType in types.ts to include these
export const INDUSTRIES: Partial<Record<BuildingType, IndustryConfig>> = {
  [BuildingType.LumberCamp as any]: {
    buildingType: BuildingType.LumberCamp as any,
    defaultRecipeId: 'ChopWood',
    workersRequired: 5,
    maxStorage: 100
  },
  [BuildingType.Mine as any]: {
    buildingType: BuildingType.Mine as any,
    defaultRecipeId: 'MineIron', // Can be switched to Stone/Coal later via UI
    workersRequired: 10,
    maxStorage: 200
  },
  [BuildingType.Farm as any]: {
    buildingType: BuildingType.Farm as any,
    defaultRecipeId: 'FarmGrain',
    workersRequired: 8,
    maxStorage: 500
  },
  [BuildingType.WaterPump as any]: {
    buildingType: BuildingType.WaterPump as any,
    defaultRecipeId: 'PumpWater',
    workersRequired: 2,
    maxStorage: 1000
  },
  [BuildingType.Workshop as any]: {
    buildingType: BuildingType.Workshop as any,
    defaultRecipeId: 'MakeHandTools',
    workersRequired: 4,
    maxStorage: 50
  },
  [BuildingType.Blacksmith as any]: {
    buildingType: BuildingType.Blacksmith as any,
    defaultRecipeId: 'MakeIronTools',
    workersRequired: 6,
    maxStorage: 100
  },
  [BuildingType.Mill as any]: {
    buildingType: BuildingType.Mill as any,
    defaultRecipeId: 'Milling',
    workersRequired: 3,
    maxStorage: 150
  },
  [BuildingType.Bakery as any]: {
    buildingType: BuildingType.Bakery as any,
    defaultRecipeId: 'Baking',
    workersRequired: 5,
    maxStorage: 100
  }
};

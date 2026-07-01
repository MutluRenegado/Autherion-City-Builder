/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BuildingType } from '../../types';

export interface BuildingUnlockConfig {
  type: BuildingType;
  unlockedAtLevel: number;
}

// Data-driven unlocks per user requirements
export const BUILDING_UNLOCKS: Record<BuildingType, BuildingUnlockConfig> = {
  [BuildingType.None]: { type: BuildingType.None, unlockedAtLevel: 1 },
  [BuildingType.Road]: { type: BuildingType.Road, unlockedAtLevel: 1 },
  [BuildingType.Residential]: { type: BuildingType.Residential, unlockedAtLevel: 1 },
  [BuildingType.Park]: { type: BuildingType.Park, unlockedAtLevel: 2 },
  [BuildingType.Services]: { type: BuildingType.Services, unlockedAtLevel: 25 },
  [BuildingType.Decorations]: { type: BuildingType.Decorations, unlockedAtLevel: 8 },
  
  // Economy Unlocks
  [BuildingType.LumberCamp]: { type: BuildingType.LumberCamp, unlockedAtLevel: 2 },
  [BuildingType.WaterPump]: { type: BuildingType.WaterPump, unlockedAtLevel: 3 },
  [BuildingType.Farm]: { type: BuildingType.Farm, unlockedAtLevel: 5 },
  [BuildingType.Mill]: { type: BuildingType.Mill, unlockedAtLevel: 6 },
  [BuildingType.Bakery]: { type: BuildingType.Bakery, unlockedAtLevel: 8 },
  [BuildingType.Market]: { type: BuildingType.Market, unlockedAtLevel: 10 },
  [BuildingType.Mine]: { type: BuildingType.Mine, unlockedAtLevel: 12 },
  [BuildingType.Workshop]: { type: BuildingType.Workshop, unlockedAtLevel: 15 },
  [BuildingType.Blacksmith]: { type: BuildingType.Blacksmith, unlockedAtLevel: 18 },
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingType, WeatherType } from '../types';

export interface DemoConfig {
  enabled: boolean;
  playbackSpeedMultiplier: number;
  startingEra: number;
  startingLevel: number;
  startingXp: number;
  startingCoins: number;
  startingPopulation: number;
  startingDay: number;
  startingWeather: WeatherType;
  unlockedBuildings: BuildingType[];
  maxLevel: number;
  maxEra: number;
  featureFlags: {
    allowProgressionBeyondEra1: boolean;
    showDemoBadge: boolean;
    lockNonEra1Buildings: boolean;
  };
}

export const DEMO_CONFIG: DemoConfig = {
  enabled: true,
  playbackSpeedMultiplier: 10.0, // 10x intro playback acceleration
  startingEra: 1, // Start always in Era 1
  startingLevel: 5, // Seeded starting level (within Era 1)
  startingXp: 1200,
  startingCoins: 50000, // Realistic Era 1 Treasury
  startingPopulation: 45, // Realistic Era 1 Population
  startingDay: 10,
  startingWeather: WeatherType.Sunny,
  unlockedBuildings: [
    BuildingType.Road,
    BuildingType.Residential,
    BuildingType.Park,
    BuildingType.LumberCamp,
    BuildingType.WaterPump,
    BuildingType.Farm,
    BuildingType.Mill,
    BuildingType.Bakery,
    BuildingType.Decorations,
    BuildingType.Market
  ],
  maxLevel: 10, // Lock progression at Level 10 (end of Era 1)
  maxEra: 1, // Prevent progression beyond Era 1
  featureFlags: {
    allowProgressionBeyondEra1: false,
    showDemoBadge: true,
    lockNonEra1Buildings: true,
  }
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { BuildingConfig, BuildingType, WeatherType } from './types';

// Map Settings
export const GRID_SIZE = 100; // 100x100 playable world (10,000 tiles)
export const CHUNK_SIZE = 10; // 10x10 tiles per chunk (100 chunks total)

// Game Settings
export const TICK_RATE_MS = 2000; // Game loop updates every 2 seconds
export const INITIAL_MONEY = 1000;

export const BUILDINGS: Record<BuildingType, BuildingConfig> = {
  [BuildingType.None]: {
    type: BuildingType.None,
    cost: 0,
    name: 'Bulldoze',
    description: 'Clear a tile',
    color: '#ef4444', // Used for UI
    popGen: 0,
    incomeGen: 0,
  },
  [BuildingType.Road]: {
    type: BuildingType.Road,
    cost: 10,
    name: 'Road',
    description: 'Connects buildings.',
    color: '#374151', // gray-700
    popGen: 0,
    incomeGen: 0,
  },
  [BuildingType.Residential]: {
    type: BuildingType.Residential,
    cost: 100,
    name: 'House',
    description: '+5 Pop/day',
    color: '#f87171', // red-400
    popGen: 5,
    incomeGen: 0,
  },
  [BuildingType.Commercial]: {
    type: BuildingType.Commercial,
    cost: 200,
    name: 'Shop',
    description: '+$15/day',
    color: '#60a5fa', // blue-400
    popGen: 0,
    incomeGen: 15,
  },
  [BuildingType.Industrial]: {
    type: BuildingType.Industrial,
    cost: 400,
    name: 'Factory',
    description: '+$40/day',
    color: '#facc15', // yellow-400
    popGen: 0,
    incomeGen: 40,
  },
  [BuildingType.Park]: {
    type: BuildingType.Park,
    cost: 50,
    name: 'Park',
    description: 'Looks nice.',
    color: '#4ade80', // green-400
    popGen: 1,
    incomeGen: 0,
  },
  [BuildingType.Services]: {
    type: BuildingType.Services,
    cost: 150,
    name: 'Services',
    description: 'Public services and health.',
    color: '#a855f7', // purple-500
    popGen: 3,
    incomeGen: 5,
  },
  [BuildingType.Utilities]: {
    type: BuildingType.Utilities,
    cost: 120,
    name: 'Utilities',
    description: 'Power and infrastructure.',
    color: '#f97316', // orange-500
    popGen: 0,
    incomeGen: 10,
  },
  [BuildingType.Decorations]: {
    type: BuildingType.Decorations,
    cost: 80,
    name: 'Decorations',
    description: 'Beautify your city.',
    color: '#22c55e', // green-500
    popGen: 2,
    incomeGen: 0,
  },
};

export interface WeatherConfig {
  type: WeatherType;
  name: string;
  description: string;
  incomeMultiplier: number;
  color: string;
  icon: string;
  buildingModifiers: Partial<Record<BuildingType, number>>;
}

export const WEATHERS: Record<WeatherType, WeatherConfig> = {
  [WeatherType.Sunny]: {
    type: WeatherType.Sunny,
    name: "Clear & Sunny",
    description: "Perfect sky island weather! Commercial income is boosted.",
    incomeMultiplier: 1.0,
    color: "bg-amber-500 border-amber-400 text-amber-950 shadow-amber-500/20",
    icon: "☀️",
    buildingModifiers: {
      [BuildingType.Commercial]: 1.15,
    }
  },
  [WeatherType.Rainy]: {
    type: WeatherType.Rainy,
    name: "Gentle Showers",
    description: "Rain nourishes the island. Parks grow faster, but commercial sales drop.",
    incomeMultiplier: 0.95,
    color: "bg-blue-600 border-blue-500 text-blue-50 shadow-blue-500/20",
    icon: "🌧️",
    buildingModifiers: {
      [BuildingType.Commercial]: 0.80,
      [BuildingType.Industrial]: 1.05,
      [BuildingType.Park]: 2.0, // Double population growth!
    }
  },
  [WeatherType.Snowy]: {
    type: WeatherType.Snowy,
    name: "Winter Snowfall",
    description: "Snow blankets the grid! Heating costs and cold weather reduce income.",
    incomeMultiplier: 0.85,
    color: "bg-cyan-100 border-cyan-300 text-cyan-900 shadow-cyan-300/25",
    icon: "❄️",
    buildingModifiers: {
      [BuildingType.Residential]: 0.90,
      [BuildingType.Commercial]: 0.80,
      [BuildingType.Industrial]: 0.85,
    }
  },
  [WeatherType.Stormy]: {
    type: WeatherType.Stormy,
    name: "Thunderstorm",
    description: "Severe lightning and heavy winds disrupt operations, reducing income.",
    incomeMultiplier: 0.75,
    color: "bg-indigo-900 border-indigo-700 text-indigo-200 animate-pulse shadow-indigo-900/40",
    icon: "⛈️",
    buildingModifiers: {
      [BuildingType.Commercial]: 0.60,
      [BuildingType.Industrial]: 0.80,
    }
  }
};
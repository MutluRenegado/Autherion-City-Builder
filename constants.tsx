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
    housingCap: 5,
  },
  [BuildingType.LumberCamp]: {
    type: BuildingType.LumberCamp,
    cost: 150,
    name: 'Lumber Camp',
    description: 'Chops wood.',
    color: '#8b5a2b', // brown
    popGen: 0,
    incomeGen: 0,
    workersReq: 5,
  },
  [BuildingType.Mine]: {
    type: BuildingType.Mine,
    cost: 300,
    name: 'Mine',
    description: 'Extracts ores and coal.',
    color: '#4b5563', // gray-600
    popGen: 0,
    incomeGen: 0,
    workersReq: 15,
  },
  [BuildingType.Farm]: {
    type: BuildingType.Farm,
    cost: 200,
    name: 'Farm',
    description: 'Grows grain.',
    color: '#eab308', // yellow-500
    popGen: 0,
    incomeGen: 0,
    workersReq: 10,
  },
  [BuildingType.WaterPump]: {
    type: BuildingType.WaterPump,
    cost: 120,
    name: 'Water Pump',
    description: 'Pumps water for the city.',
    color: '#3b82f6', // blue-500
    popGen: 0,
    incomeGen: 0,
    workersReq: 2,
  },
  [BuildingType.Workshop]: {
    type: BuildingType.Workshop,
    cost: 250,
    name: 'Workshop',
    description: 'Crafts basic hand tools.',
    color: '#b45309', // amber-700
    popGen: 0,
    incomeGen: 0,
    workersReq: 8,
  },
  [BuildingType.Blacksmith]: {
    type: BuildingType.Blacksmith,
    cost: 500,
    name: 'Blacksmith',
    description: 'Forges iron tools.',
    color: '#1f2937', // gray-800
    popGen: 0,
    incomeGen: 0,
    workersReq: 12,
  },
  [BuildingType.Mill]: {
    type: BuildingType.Mill,
    cost: 350,
    name: 'Mill',
    description: 'Grinds grain into flour.',
    color: '#fcd34d', // amber-300
    popGen: 0,
    incomeGen: 0,
    workersReq: 5,
  },
  [BuildingType.Bakery]: {
    type: BuildingType.Bakery,
    cost: 400,
    name: 'Bakery',
    description: 'Bakes fresh bread.',
    color: '#d97706', // amber-600
    popGen: 0,
    incomeGen: 0,
    workersReq: 3,
  },
  [BuildingType.Market]: {
    type: BuildingType.Market,
    cost: 800,
    name: 'Marketplace',
    description: 'Allows citizen trade & commerce.',
    color: '#8b5cf6', // violet-500
    popGen: 0,
    incomeGen: 50, // Markets still generate a little base tax
    workersReq: 8,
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
    workersReq: 10,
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
    buildingModifiers: {}
  },
  [WeatherType.Rainy]: {
    type: WeatherType.Rainy,
    name: "Rainy",
    description: "Rain helps crops.",
    incomeMultiplier: 1.0,
    color: "bg-blue-500 border-blue-400 text-blue-950",
    icon: "🌧️",
    buildingModifiers: {}
  },
  [WeatherType.Snowy]: {
    type: WeatherType.Snowy,
    name: "Snowy",
    description: "Cold.",
    incomeMultiplier: 0.8,
    color: "bg-gray-200 border-gray-300 text-gray-800",
    icon: "❄️",
    buildingModifiers: {}
  },
  [WeatherType.Stormy]: {
    type: WeatherType.Stormy,
    name: "Stormy",
    description: "Dangerous.",
    incomeMultiplier: 0.5,
    color: "bg-gray-800 border-gray-900 text-white",
    icon: "⛈️",
    buildingModifiers: {}
  }
};
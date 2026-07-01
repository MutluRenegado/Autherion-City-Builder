/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
export enum BuildingType {
  None = 'None',
  Road = 'Road',
  Residential = 'Residential',
  Park = 'Park',
  Services = 'Services',
  Decorations = 'Decorations',
  
  // New Industry & Economy Buildings
  LumberCamp = 'LumberCamp',
  Mine = 'Mine',
  Farm = 'Farm',
  WaterPump = 'WaterPump',
  Workshop = 'Workshop',
  Blacksmith = 'Blacksmith',
  Mill = 'Mill',
  Bakery = 'Bakery',
  Market = 'Market'
}

export enum WeatherType {
  Sunny = 'Sunny',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Stormy = 'Stormy',
}

export interface BuildingConfig {
  type: BuildingType;
  cost: number;
  name: string;
  description: string;
  color: string; // Main color for 3D material
  popGen: number; // Population generation per tick
  incomeGen: number; // Money generation per tick
  workersReq?: number; // How many workers this building requires
  housingCap?: number; // How many residents this building holds
}

export interface TileData {
  x: number;
  y: number;
  buildingType: BuildingType;
  variant?: number;
  objectId?: string;
  entityId?: number;
  chunkId?: string;
  ownerId?: string;
  timestamp?: number;
  version?: number;
  upgradeLevel?: number;
  constructionProgress?: number;
}

export interface ChunkData {
  id: string;
  chunkX: number;
  chunkY: number;
  tiles: TileData[][];
}

export type Grid = TileData[][];

export interface CityStats {
  money: number;
  population: number;
  day: number;
  weather: WeatherType;
}

export interface AIGoal {
  description: string;
  targetType: 'population' | 'money' | 'building_count';
  targetValue: number;
  buildingType?: BuildingType; // If target is building_count
  reward: number;
  completed: boolean;
}

export interface NewsItem {
  id: string;
  text: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface HistoryRecord {
  day: number;
  money: number;
  population: number;
}
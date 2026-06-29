/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export interface ChunkSaveData {
  chunkX: number;
  chunkY: number;
  tiles: Array<{ x: number; y: number; buildingType: string; level: number }>;
}

export interface VersionedSaveData {
  version: string;
  timestamp: number;
  cityName: string;
  money: number;
  population: number;
  chunks: ChunkSaveData[];
  unlockedUpgrades: string[];
}

export class SaveEngineModule implements IEngineModule {
  public name = 'SaveEngineModule';
  private currentVersion = '8.0.0';

  public async init(): Promise<void> {
    console.log('[SaveEngineModule] Versioned chunk-based save pipeline active.');
  }

  public createSavePayload(cityName: string, money: number, population: number, chunks: ChunkSaveData[]): VersionedSaveData {
    return {
      version: this.currentVersion,
      timestamp: Date.now(),
      cityName,
      money,
      population,
      chunks,
      unlockedUpgrades: [],
    };
  }

  public migrateSave(rawData: any): VersionedSaveData {
    if (!rawData || !rawData.version) {
      console.log('[SaveEngineModule] Migrating legacy save (v1.0 - v7.0) to v8.0.0 format...');
      return {
        version: this.currentVersion,
        timestamp: Date.now(),
        cityName: rawData?.cityName || 'My Metropolis',
        money: rawData?.money || 1000,
        population: rawData?.population || 0,
        chunks: rawData?.chunks || [],
        unlockedUpgrades: [],
      };
    }
    return rawData as VersionedSaveData;
  }
}

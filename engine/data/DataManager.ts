/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RawBuildingConfig {
  id: string;
  name: string;
  description: string;
  cost: number;
  color: string;
  category: string;
  maxLevel: number;
  stages: string[];
  production: {
    income: number;
    population: number;
    power: number;
    water: number;
  };
  upgrades?: Array<{
    level: number;
    cost: number;
    popBoost?: number;
    incomeBoost?: number;
    name: string;
  }>;
}

export class DataManager {
  private static instance: DataManager;
  private buildings: Map<string, RawBuildingConfig> = new Map();
  private resources: Map<string, any> = new Map();
  private terrain: Map<string, any> = new Map();
  private decorations: Map<string, any> = new Map();
  private upgrades: Map<string, any> = new Map();
  private loaded: boolean = false;

  private constructor() {}

  public static getInstance(): DataManager {
    if (!DataManager.instance) {
      DataManager.instance = new DataManager();
    }
    return DataManager.instance;
  }

  public async loadAllData(): Promise<void> {
    try {
      const [bRes, rRes, tRes, dRes, uRes] = await Promise.all([
        fetch('/assets/data/buildings/buildings.json').then(r => r.json()).catch(() => null),
        fetch('/assets/data/resources/resources.json').then(r => r.json()).catch(() => null),
        fetch('/assets/data/terrain/terrain.json').then(r => r.json()).catch(() => null),
        fetch('/assets/data/decorations/decorations.json').then(r => r.json()).catch(() => null),
        fetch('/assets/data/upgrades/upgrades.json').then(r => r.json()).catch(() => null),
      ]);

      if (bRes) {
        Object.entries(bRes).forEach(([key, val]) => this.buildings.set(key, val as RawBuildingConfig));
      }
      if (rRes) {
        Object.entries(rRes).forEach(([key, val]) => this.resources.set(key, val));
      }
      if (tRes) {
        Object.entries(tRes).forEach(([key, val]) => this.terrain.set(key, val));
      }
      if (dRes) {
        Object.entries(dRes).forEach(([key, val]) => this.decorations.set(key, val));
      }
      if (uRes) {
        Object.entries(uRes).forEach(([key, val]) => this.upgrades.set(key, val));
      }

      this.loaded = true;
      console.log('[DataManager] All external game configs successfully loaded.');
    } catch (error) {
      console.warn('[DataManager] Failed to fetch external configs, relying on fallback data.', error);
    }
  }

  public isLoaded(): boolean {
    return this.loaded;
  }

  public getBuildingConfig(id: string): RawBuildingConfig | undefined {
    return this.buildings.get(id);
  }

  public getAllBuildings(): RawBuildingConfig[] {
    return Array.from(this.buildings.values());
  }

  public getResourceConfig(id: string): any {
    return this.resources.get(id);
  }

  public getTerrainConfig(id: string): any {
    return this.terrain.get(id);
  }

  public getDecorationConfig(id: string): any {
    return this.decorations.get(id);
  }

  public getUpgradeConfig(id: string): any {
    return this.upgrades.get(id);
  }
}

export const dataManager = DataManager.getInstance();

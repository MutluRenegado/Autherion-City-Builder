/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export interface BuildingState {
  id: string;
  type: string;
  stage: 'foundation' | 'framing' | 'complete';
  constructionProgress: number; // 0 to 100
  upgradeLevel: number; // 1 to 5
  health: number; // 0 to 100
  isDamaged: boolean;
  isRepairing: boolean;
  isWorking: boolean;
  skinVariant: string;
}

export class BuildingEngine implements IEngineModule {
  public name = 'BuildingEngine';
  private buildings: Map<string, BuildingState> = new Map();

  public async init(): Promise<void> {
    console.log('[BuildingEngine] Advanced building lifecycle engine loaded.');
  }

  public registerBuilding(building: BuildingState): void {
    this.buildings.set(building.id, building);
  }

  public update(dt: number): void {
    this.buildings.forEach((b) => {
      if (b.stage !== 'complete') {
        b.constructionProgress += dt * 10;
        if (b.constructionProgress >= 100) {
          if (b.stage === 'foundation') b.stage = 'framing';
          else if (b.stage === 'framing') b.stage = 'complete';
          b.constructionProgress = 0;
        }
      }
      if (b.isRepairing) {
        b.health = Math.min(100, b.health + dt * 20);
        if (b.health >= 100) {
          b.isRepairing = false;
          b.isDamaged = false;
        }
      }
    });
  }

  public upgradeBuilding(id: string): boolean {
    const b = this.buildings.get(id);
    if (b && b.stage === 'complete' && b.upgradeLevel < 5) {
      b.upgradeLevel += 1;
      return true;
    }
    return false;
  }

  public damageBuilding(id: string, amount: number): void {
    const b = this.buildings.get(id);
    if (b) {
      b.health = Math.max(0, b.health - amount);
      if (b.health < 100) b.isDamaged = true;
    }
  }

  public repairBuilding(id: string): void {
    const b = this.buildings.get(id);
    if (b && b.isDamaged) {
      b.isRepairing = true;
    }
  }

  public getBuilding(id: string): BuildingState | undefined {
    return this.buildings.get(id);
  }
}

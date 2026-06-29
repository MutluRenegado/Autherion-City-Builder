/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingState } from '../subsystems/BuildingEngine';

export class BuildingInstance {
  public data: BuildingState;

  constructor(id: string, type: string) {
    this.data = {
      id,
      type,
      stage: 'foundation',
      constructionProgress: 0,
      upgradeLevel: 1,
      health: 100,
      isDamaged: false,
      isRepairing: false,
      isWorking: true,
      skinVariant: 'default',
    };
  }

  public getVisualState(): string {
    if (this.data.isDamaged && this.data.health < 30) return 'critical_damage';
    if (this.data.stage !== 'complete') return `construction_${this.data.stage}`;
    return `level_${this.data.upgradeLevel}_${this.data.skinVariant}`;
  }
}

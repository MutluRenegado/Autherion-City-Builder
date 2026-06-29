/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class LightingEngine implements IEngineModule {
  public name = 'LightingEngine';
  private timeOfDay: number = 12.0; // 24-hour cycle

  public async init(): Promise<void> {
    console.log('[LightingEngine] Day/night simulation subsystem ready.');
  }

  public update(dt: number): void {
    // Progress time of day
    this.timeOfDay = (this.timeOfDay + dt * 0.05) % 24;
  }

  public getTimeOfDay(): number {
    return this.timeOfDay;
  }

  public isNight(): boolean {
    return this.timeOfDay < 6.0 || this.timeOfDay > 19.0;
  }
}

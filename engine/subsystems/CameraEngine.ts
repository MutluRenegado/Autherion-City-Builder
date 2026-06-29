/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class CameraEngine implements IEngineModule {
  public name = 'CameraEngine';
  public x: number = 0;
  public y: number = 0;
  public zoom: number = 1.0;

  public async init(): Promise<void> {
    console.log('[CameraEngine] Projection and viewport controller active.');
  }

  public setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  public setZoom(zoom: number): void {
    this.zoom = Math.max(0.5, Math.min(2.5, zoom));
  }
}

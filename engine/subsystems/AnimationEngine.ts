/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class AnimationEngine implements IEngineModule {
  public name = 'AnimationEngine';

  public async init(): Promise<void> {
    console.log('[AnimationEngine] Sprite frame and animation pipeline initialized.');
  }

  public update(dt: number): void {
    // Tick sprite animation frames
  }
}

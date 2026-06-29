/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class AudioEngine implements IEngineModule {
  public name = 'AudioEngine';

  public async init(): Promise<void> {
    console.log('[AudioEngine] WebAudio spatial sound manager initialized.');
  }

  public playSound(soundId: string): void {
    // Audio triggering stub
  }
}

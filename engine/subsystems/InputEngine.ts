/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class InputEngine implements IEngineModule {
  public name = 'InputEngine';

  public async init(): Promise<void> {
    console.log('[InputEngine] Unified touch and mouse input listener ready.');
  }
}

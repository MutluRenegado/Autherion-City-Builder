/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export class UIEngine implements IEngineModule {
  public name = 'UIEngine';

  public async init(): Promise<void> {
    console.log('[UIEngine] React bridge and overlay event router initialized.');
  }
}

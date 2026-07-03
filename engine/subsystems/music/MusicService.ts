/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { musicDirector } from './MusicDirector';
import { MusicRequest } from './MusicTypes';

export class MusicService {
  public transition(request: MusicRequest): void {
    musicDirector.transition(request);
  }

  public publishEvent(event: string, data?: any): void {
    musicDirector.publishEvent(event, data);
  }
}

export const musicService = new MusicService();

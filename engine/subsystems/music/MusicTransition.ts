/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicRequest } from './MusicTypes';

export interface MusicTransition {
  fromState: string;
  toState: string;
  durationMs: number;
  request: MusicRequest;
}

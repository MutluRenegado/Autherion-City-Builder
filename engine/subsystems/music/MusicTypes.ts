/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicEmotion } from './MusicEmotion';
import { MusicTheme } from './MusicTheme';
import { MusicLayer } from './MusicLayer';
import { MusicPriority } from './MusicPriority';

export interface MusicRequest {
  theme?: MusicTheme | string;
  emotion: MusicEmotion | string;
  intensity?: number; // 0.0 to 1.0
  duration?: number;  // transition speed in ms
  priority?: MusicPriority | number;
  requesterId: string;
}

export interface ActiveMusicState {
  theme: MusicTheme | string;
  emotion: MusicEmotion | string;
  intensity: number;
  activeLayers: Set<MusicLayer>;
  trackId: string;
}

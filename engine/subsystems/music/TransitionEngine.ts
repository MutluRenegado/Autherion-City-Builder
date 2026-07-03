/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { engine } from '../../EngineCore';

export class TransitionEngine {
  public executeTransition(
    trackId: string,
    volumeMultiplier: number,
    durationMs: number,
    lowpassFreqHz: number
  ): void {
    console.log(`[TransitionEngine] Executing transition: Track="${trackId}", Vol=${volumeMultiplier.toFixed(2)}, Filter=${Math.round(lowpassFreqHz)}Hz, Fade=${durationMs}ms`);
    engine.audioEngine.playTrack(trackId, volumeMultiplier, durationMs, lowpassFreqHz);
  }
}

export const transitionEngine = new TransitionEngine();

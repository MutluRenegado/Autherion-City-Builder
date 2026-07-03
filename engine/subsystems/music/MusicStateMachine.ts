/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicTheme } from './MusicTheme';
import { MusicEmotion } from './MusicEmotion';
import { MusicLayer } from './MusicLayer';
import { ActiveMusicState } from './MusicTypes';

export class MusicStateMachine {
  private currentState: ActiveMusicState = {
    theme: MusicTheme.Gameplay,
    emotion: MusicEmotion.Hope,
    intensity: 0.6,
    activeLayers: new Set([MusicLayer.Strings, MusicLayer.LowDrones]),
    trackId: 'march_of_centurions'
  };

  public getCurrentState(): ActiveMusicState {
    return this.currentState;
  }

  public updateState(updates: Partial<ActiveMusicState>): void {
    this.currentState = {
      ...this.currentState,
      ...updates
    };
    console.log(`[MusicStateMachine] State: Theme=${this.currentState.theme}, Emotion=${this.currentState.emotion}, Intensity=${this.currentState.intensity.toFixed(2)}, Track=${this.currentState.trackId}`);
  }
}

export const musicStateMachine = new MusicStateMachine();

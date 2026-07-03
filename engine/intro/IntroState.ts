/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface IntroState {
  completed: boolean;
  playing: boolean;
  paused: boolean;
  isReplay: boolean;
}

export class IntroStateTracker {
  private state: IntroState = {
    completed: false,
    playing: false,
    paused: false,
    isReplay: false,
  };

  public getState(): IntroState {
    return { ...this.state };
  }

  public setCompleted(completed: boolean): void {
    this.state.completed = completed;
    if (completed) {
      localStorage.setItem('introCompleted', 'true');
    } else {
      localStorage.removeItem('introCompleted');
    }
  }

  public setPlaying(playing: boolean): void {
    this.state.playing = playing;
  }

  public setPaused(paused: boolean): void {
    this.state.paused = paused;
  }

  public setIsReplay(isReplay: boolean): void {
    this.state.isReplay = isReplay;
  }

  public loadFromStorage(): void {
    this.state.completed = localStorage.getItem('introCompleted') === 'true';
  }
}

export const introState = new IntroStateTracker();

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundManager {
  private isMuted: boolean = false;
  public playPlace() {
    // Stub
  }
  public playClick() {
    // Stub for Web Audio API logic
  }
  public playDemolish() {
    // Stub
  }
  public playGoalComplete() {
    // Stub
  }
  public getSFXEnabled(): boolean {
    return this.isMuted;
  }

  public setSFXEnabled(enabled: boolean): void {
    this.isMuted = enabled;
  }
}

export const soundManager = new SoundManager();

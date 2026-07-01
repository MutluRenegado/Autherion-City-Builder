/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../engine/events/EventBus';

export interface PrestigeState {
  score: number; // 0 - 1000+
  rating: string; // F, D, C, B, A, S, S+
  achievements: string[];
}

class PrestigeService {
  private state: PrestigeState = {
    score: 0,
    rating: 'F',
    achievements: []
  };

  public getState(): PrestigeState {
    return this.state;
  }

  public addScore(points: number, reason: string): void {
    this.state.score += points;
    this.updateRating();
    eventBus.emit('PRESTIGE_UPDATED', { score: this.state.score, reason });
  }

  private updateRating(): void {
    const s = this.state.score;
    let newRating = 'F';
    if (s > 1000) newRating = 'S+';
    else if (s > 800) newRating = 'S';
    else if (s > 600) newRating = 'A';
    else if (s > 400) newRating = 'B';
    else if (s > 200) newRating = 'C';
    else if (s > 50) newRating = 'D';

    if (newRating !== this.state.rating) {
      this.state.rating = newRating;
      eventBus.emit('CITY_RATING_CHANGED', { rating: newRating });
    }
  }

  public unlockAchievement(id: string): void {
    if (!this.state.achievements.includes(id)) {
      this.state.achievements.push(id);
      this.addScore(50, `Achievement Unlocked: ${id}`);
    }
  }

  public loadState(state: PrestigeState): void {
    this.state = state;
    eventBus.emit('PRESTIGE_STATE_CHANGED', this.state);
  }
}

export const prestigeService = new PrestigeService();

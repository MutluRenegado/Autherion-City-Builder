/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EconomyState {
  coins: number;
  xp: number;
  dailyStreak: number;
  lastDailyClaim: number;
  doubleIncomeUntil: number;
}

type EconomyListener = (state: EconomyState) => void;

class EconomyService {
  private state: EconomyState = {
    coins: 5000,
    xp: 0,
    dailyStreak: 0,
    lastDailyClaim: 0,
    doubleIncomeUntil: 0,
  };
  private listeners: EconomyListener[] = [];

  public getState(): EconomyState {
    return this.state;
  }

  public setState(savedState: Partial<EconomyState>) {
    this.state = { ...this.state, ...savedState };
    this.emit();
  }

  public addCoins(amount: number, reason: string) {
    this.state.coins += amount;
    this.emit();
  }

  public removeCoins(amount: number, reason: string): boolean {
    if (this.state.coins >= amount) {
      this.state.coins -= amount;
      this.emit();
      return true;
    }
    return false;
  }

  public spendCoins(amount: number, reason: string): boolean {
    return this.removeCoins(amount, reason);
  }

  // --- Boosts ---
  public activateDoubleIncome(minutes: number) {
    const ms = minutes * 60 * 1000;
    const now = Date.now();
    if (this.state.doubleIncomeUntil > now) {
      this.state.doubleIncomeUntil += ms;
    } else {
      this.state.doubleIncomeUntil = now + ms;
    }
    this.emit();
  }

  public getDoubleIncomeRemainingSec(): number {
    const remaining = this.state.doubleIncomeUntil - Date.now();
    return remaining > 0 ? Math.floor(remaining / 1000) : 0;
  }

  public getIncomeMultiplier(): number {
    let mult = 1.0;
    if (this.state.doubleIncomeUntil > Date.now()) {
      mult *= 2.0;
    }
    return mult;
  }

  // --- Daily Rewards ---
  public claimDailyReward(): { coins: number; gems: number; streak: number } | null {
    const now = Date.now();
    const msInDay = 24 * 60 * 60 * 1000;
    const timeSinceLast = now - this.state.lastDailyClaim;

    if (timeSinceLast < msInDay) {
      return null; // Not ready
    }

    if (timeSinceLast < 2 * msInDay) {
      this.state.dailyStreak += 1;
    } else {
      this.state.dailyStreak = 1; // Streak broken
    }

    this.state.lastDailyClaim = now;
    
    const baseCoins = 1000;
    const baseGems = 10;
    const multiplier = 1 + (this.state.dailyStreak * 0.2);

    const coinsReward = Math.floor(baseCoins * multiplier);
    const gemsReward = Math.floor(baseGems * multiplier);

    this.addCoins(coinsReward, 'daily_reward');
    // We let the caller handle the gems via commerceService
    
    this.emit();
    return { coins: coinsReward, gems: gemsReward, streak: this.state.dailyStreak };
  }

  public getDailyRewardStatus(): { claimable: boolean; timeRemainingMs: number } {
    const now = Date.now();
    const msInDay = 24 * 60 * 60 * 1000;
    const timeSinceLast = now - this.state.lastDailyClaim;
    const claimable = timeSinceLast >= msInDay;
    const timeRemainingMs = claimable ? 0 : msInDay - timeSinceLast;
    return { claimable, timeRemainingMs };
  }

  public resetAllProgress() {
    this.state = {
      coins: 5000,
      xp: 0,
      dailyStreak: 0,
      lastDailyClaim: 0,
      doubleIncomeUntil: 0,
    };
    this.emit();
  }

  public subscribe(listener: EconomyListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private emit() {
    this.listeners.forEach(l => l(this.state));
  }
}

export const economyService = new EconomyService();

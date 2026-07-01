/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CommerceState {
  gems: number;
  vipUntil: number; // Timestamp
  seasonPassActive: boolean;
}

type CommerceListener = (state: CommerceState) => void;

class CommerceService {
  private state: CommerceState = {
    gems: 0,
    vipUntil: 0,
    seasonPassActive: false,
  };
  private listeners: CommerceListener[] = [];

  public getState(): CommerceState {
    return this.state;
  }

  public setState(savedState: Partial<CommerceState>) {
    this.state = { ...this.state, ...savedState };
    this.emit();
  }

  public addGems(amount: number, reason: string) {
    this.state.gems += amount;
    this.emit();
    console.log(`[Commerce] +${amount} Gems (${reason}). Total: ${this.state.gems}`);
  }

  public spendGems(amount: number, reason: string): boolean {
    if (this.state.gems >= amount) {
      this.state.gems -= amount;
      this.emit();
      console.log(`[Commerce] -${amount} Gems (${reason}). Total: ${this.state.gems}`);
      return true;
    }
    return false;
  }

  public activateVIP(days: number) {
    const now = Date.now();
    if (this.state.vipUntil > now) {
      this.state.vipUntil += days * 24 * 60 * 60 * 1000;
    } else {
      this.state.vipUntil = now + days * 24 * 60 * 60 * 1000;
    }
    this.emit();
  }

  public isVIP(): boolean {
    return this.state.vipUntil > Date.now();
  }

  public activateSeasonPass() {
    this.state.seasonPassActive = true;
    this.emit();
  }

  public resetProgress() {
    this.state = { gems: 0, vipUntil: 0, seasonPassActive: false };
    this.emit();
  }

  public subscribe(listener: CommerceListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private emit() {
    this.listeners.forEach(l => l(this.state));
  }
}

export const commerceService = new CommerceService();

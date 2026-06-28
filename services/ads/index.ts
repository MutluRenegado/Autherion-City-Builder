/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from './AdConfig';
export * from './RewardedAdService';
export * from './InterstitialAdService';
export * from './AdManager';

import { adManager } from './AdManager';

export type AdRewardType = 'COINS_500' | 'FINISH_BUILDING' | 'DOUBLE_INCOME' | 'MYSTERY_CHEST' | 'PREMIUM_DECORATION';

/**
 * Legacy AdService wrapper for backward-compatibility across existing UI overlays.
 */
export class AdServiceAdapter {
  private static instance: AdServiceAdapter;
  private adsEnabled: boolean = true;
  private watchedCount: number = 0;
  private lastWatchedTime: number = 0;

  private constructor() {
    adManager.initialize();
  }

  public static getInstance(): AdServiceAdapter {
    if (!AdServiceAdapter.instance) {
      AdServiceAdapter.instance = new AdServiceAdapter();
    }
    return AdServiceAdapter.instance;
  }

  public getActiveProviderName(): string {
    return 'Google AdMob (Production Bridge)';
  }

  public setProvider(providerName: string): void {
    console.log(`[AdServiceAdapter] Set provider requested: ${providerName}. Managed by AdManager.`);
  }

  public setAdsEnabled(enabled: boolean): void {
    this.adsEnabled = enabled;
  }

  public getAdsEnabled(): boolean {
    return this.adsEnabled;
  }

  public isAdAvailable(): boolean {
    if (!this.adsEnabled) return false;
    return adManager.isRewardedReady();
  }

  public async watchRewardedAd(rewardType: AdRewardType): Promise<boolean> {
    if (!this.adsEnabled) return false;
    const success = await adManager.showRewarded((reward) => {
      console.log(`[AdServiceAdapter] Reward granted for ${rewardType}:`, reward);
    });
    if (success) {
      this.watchedCount++;
      this.lastWatchedTime = Date.now();
    }
    return success;
  }

  public getStats() {
    return {
      watchedCount: this.watchedCount,
      lastWatchedTime: this.lastWatchedTime,
    };
  }
}

export const adService = AdServiceAdapter.getInstance();

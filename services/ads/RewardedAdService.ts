/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AdMob, RewardAdPluginEvents, AdMobRewardItem } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';
import { adConfig } from './AdConfig';
import { analyticsService } from '../analytics';

export type RewardCallback = (reward: AdMobRewardItem | { type: string; amount: number }) => void;

export class RewardedAdService {
  private static instance: RewardedAdService;
  private isLoaded: boolean = false;
  private isLoading: boolean = false;
  private rewardCallback: RewardCallback | null = null;

  private constructor() {
    this.registerEventListeners();
  }

  public static getInstance(): RewardedAdService {
    if (!RewardedAdService.instance) {
      RewardedAdService.instance = new RewardedAdService();
    }
    return RewardedAdService.instance;
  }

  private registerEventListeners(): void {
    if (!Capacitor.isNativePlatform()) return;

    try {
      AdMob.addListener(RewardAdPluginEvents.Loaded, () => {
        if (adConfig.isDev) console.log('[AdMob Rewarded] Ad loaded successfully.');
        this.isLoaded = true;
        this.isLoading = false;
      });

      AdMob.addListener(RewardAdPluginEvents.FailedToLoad, (error) => {
        if (adConfig.isDev) console.warn('[AdMob Rewarded] Failed to load ad:', error);
        this.isLoaded = false;
        this.isLoading = false;
        // Automatic retry after 10 seconds
        setTimeout(() => this.preload(), 10000);
      });

      AdMob.addListener(RewardAdPluginEvents.Rewarded, (reward: AdMobRewardItem) => {
        if (adConfig.isDev) console.log('[AdMob Rewarded] Reward earned:', reward);
        if (this.rewardCallback) {
          this.rewardCallback(reward);
          this.rewardCallback = null;
        }
      });

      AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
        if (adConfig.isDev) console.log('[AdMob Rewarded] Ad dismissed by user. Reloading...');
        this.isLoaded = false;
        // Auto-reload after closing
        this.preload();
      });
    } catch (e: any) {
      console.warn('[AdMob Rewarded] Listener registration error:', e.message);
    }
  }

  public async preload(): Promise<void> {
    if (this.isLoaded || this.isLoading) return;

    if (!Capacitor.isNativePlatform()) {
      if (adConfig.isDev) console.log('[AdMob Rewarded] Preloading simulated web rewarded ad...');
      this.isLoaded = true;
      return;
    }

    this.isLoading = true;
    try {
      await AdMob.prepareRewardVideoAd({
        adId: adConfig.rewardedAdId,
      });
    } catch (e: any) {
      this.isLoading = false;
      this.isLoaded = false;
      if (adConfig.isDev) console.warn('[AdMob Rewarded] Prepare error:', e.message);
    }
  }

  public isReady(): boolean {
    return this.isLoaded;
  }

  public async show(onReward: RewardCallback): Promise<boolean> {
    if (!this.isLoaded) {
      if (adConfig.isDev) console.warn('[AdMob Rewarded] Ad not ready yet. Preloading...');
      this.preload();
      return false;
    }

    this.rewardCallback = onReward;

    if (!Capacitor.isNativePlatform()) {
      if (adConfig.isDev) console.log('[AdMob Rewarded] Exhibiting simulated web rewarded video...');
      await new Promise((resolve) => setTimeout(resolve, 1500));
      onReward({ type: 'COINS', amount: 500 });
      this.isLoaded = false;
      this.preload();
      return true;
    }

    try {
      await AdMob.showRewardVideoAd();
      this.isLoaded = false;
      return true;
    } catch (e: any) {
      analyticsService.logCrash('network', `Rewarded show error: ${e.message}`);
      this.isLoaded = false;
      this.preload();
      return false;
    }
  }
}

export const rewardedAdService = RewardedAdService.getInstance();

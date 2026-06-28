/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AdMob } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';
import { adConfig } from './AdConfig';
import { rewardedAdService, RewardCallback } from './RewardedAdService';
import { interstitialAdService } from './InterstitialAdService';
import { analyticsService } from '../analytics';

export class AdManager {
  private static instance: AdManager;
  private isInitialized: boolean = false;
  private initializingPromise: Promise<void> | null = null;

  private constructor() {}

  public static getInstance(): AdManager {
    if (!AdManager.instance) {
      AdManager.instance = new AdManager();
    }
    return AdManager.instance;
  }

  public async initialize(): Promise<void> {
    if (this.isInitialized) return;
    if (this.initializingPromise) return this.initializingPromise;

    this.initializingPromise = (async () => {
      try {
        if (adConfig.isDev) {
          console.log('[AdManager] Initializing Google Mobile Ads SDK...', {
            isDev: adConfig.isDev,
            rewardedId: adConfig.rewardedAdId,
            interstitialId: adConfig.interstitialAdId,
          });
        }

        if (Capacitor.isNativePlatform()) {
          await AdMob.initialize({
            initializeForTesting: adConfig.isDev,
            testingDevices: adConfig.testingDevices,
          });
        }

        this.isInitialized = true;
        analyticsService.trackEvent('session_start', { ad_sdk_initialized: true });
        
        // Preload initial ads after successful SDK initialization
        this.preloadAds();
      } catch (e: any) {
        if (adConfig.isDev) console.warn('[AdManager] Initialization warning:', e.message);
        analyticsService.logCrash('loading', `AdMob SDK Initialization error: ${e.message}`);
        // Mark as initialized so fallback web simulation operates cleanly
        this.isInitialized = true;
        this.preloadAds();
      } finally {
        this.initializingPromise = null;
      }
    })();

    return this.initializingPromise;
  }

  public preloadAds(): void {
    rewardedAdService.preload();
    interstitialAdService.preload();
  }

  public isRewardedReady(): boolean {
    return rewardedAdService.isReady();
  }

  public isInterstitialReady(): boolean {
    return interstitialAdService.isReady();
  }

  public async showRewarded(onReward: RewardCallback): Promise<boolean> {
    if (!this.isInitialized) await this.initialize();
    return rewardedAdService.show(onReward);
  }

  public async showInterstitial(): Promise<boolean> {
    if (!this.isInitialized) await this.initialize();
    return interstitialAdService.show();
  }
}

export const adManager = AdManager.getInstance();

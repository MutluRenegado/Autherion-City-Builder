/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AdMob, InterstitialAdPluginEvents } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';
import { adConfig } from './AdConfig';
import { analyticsService } from '../analytics';

export class InterstitialAdService {
  private static instance: InterstitialAdService;
  private isLoaded: boolean = false;
  private isLoading: boolean = false;

  private constructor() {
    this.registerEventListeners();
  }

  public static getInstance(): InterstitialAdService {
    if (!InterstitialAdService.instance) {
      InterstitialAdService.instance = new InterstitialAdService();
    }
    return InterstitialAdService.instance;
  }

  private registerEventListeners(): void {
    if (!Capacitor.isNativePlatform()) return;

    try {
      AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => {
        if (adConfig.isDev) console.log('[AdMob Interstitial] Ad loaded successfully.');
        this.isLoaded = true;
        this.isLoading = false;
      });

      AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, (error) => {
        if (adConfig.isDev) console.warn('[AdMob Interstitial] Failed to load ad:', error);
        this.isLoaded = false;
        this.isLoading = false;
        // Automatic retry after 15 seconds
        setTimeout(() => this.preload(), 15000);
      });

      AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
        if (adConfig.isDev) console.log('[AdMob Interstitial] Ad dismissed. Auto-reloading...');
        this.isLoaded = false;
        this.preload();
      });
    } catch (e: any) {
      console.warn('[AdMob Interstitial] Listener registration error:', e.message);
    }
  }

  public async preload(): Promise<void> {
    if (this.isLoaded || this.isLoading) return;

    if (!Capacitor.isNativePlatform()) {
      if (adConfig.isDev) console.log('[AdMob Interstitial] Preloading simulated web interstitial...');
      this.isLoaded = true;
      return;
    }

    this.isLoading = true;
    try {
      await AdMob.prepareInterstitial({
        adId: adConfig.interstitialAdId,
      });
    } catch (e: any) {
      this.isLoading = false;
      this.isLoaded = false;
      if (adConfig.isDev) console.warn('[AdMob Interstitial] Prepare error:', e.message);
    }
  }

  public isReady(): boolean {
    return this.isLoaded;
  }

  public async show(): Promise<boolean> {
    if (!this.isLoaded) {
      if (adConfig.isDev) console.warn('[AdMob Interstitial] Ad not ready yet. Preloading...');
      this.preload();
      return false;
    }

    if (!Capacitor.isNativePlatform()) {
      if (adConfig.isDev) console.log('[AdMob Interstitial] Displaying simulated web interstitial break...');
      await new Promise((resolve) => setTimeout(resolve, 1000));
      this.isLoaded = false;
      this.preload();
      return true;
    }

    try {
      await AdMob.showInterstitial();
      this.isLoaded = false;
      return true;
    } catch (e: any) {
      analyticsService.logCrash('network', `Interstitial show error: ${e.message}`);
      this.isLoaded = false;
      this.preload();
      return false;
    }
  }
}

export const interstitialAdService = InterstitialAdService.getInstance();

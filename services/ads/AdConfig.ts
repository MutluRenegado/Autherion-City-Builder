/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AdMobConfiguration {
  isDev: boolean;
  appId: string;
  rewardedAdId: string;
  interstitialAdId: string;
  testingDevices?: string[];
}

// Google Official Test Ad Unit IDs for Android
const TEST_ADMOB_APP_ID = 'ca-app-pub-3940256099942544~3347511713';
const TEST_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';
const TEST_INTERSTITIAL_ID = 'ca-app-pub-3940256099942544/1033173712';

const metaEnv = (import.meta as any).env || {};
const isDevMode = metaEnv.DEV || !metaEnv.VITE_ADMOB_REWARDED_ID;

export const adConfig: AdMobConfiguration = {
  isDev: isDevMode,
  appId: (metaEnv.VITE_ADMOB_APP_ID as string) || TEST_ADMOB_APP_ID,
  rewardedAdId: isDevMode ? TEST_REWARDED_ID : ((metaEnv.VITE_ADMOB_REWARDED_ID as string) || TEST_REWARDED_ID),
  interstitialAdId: isDevMode ? TEST_INTERSTITIAL_ID : ((metaEnv.VITE_ADMOB_INTERSTITIAL_ID as string) || TEST_INTERSTITIAL_ID),
  testingDevices: isDevMode ? [] : [],
};

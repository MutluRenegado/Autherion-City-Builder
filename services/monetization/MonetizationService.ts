/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class MonetizationService {
  public trackEvent(eventName: string, params?: Record<string, any>) {
    // Analytics stub
  }
  
  public resetPurchases() {
    // Billing stub
  }

  public showAd() {
    // Ads stub
  }
}

export const monetizationService = new MonetizationService();
// Export aliases to avoid updating 50 files if not needed, or update the files.
// The user asked to document decisions. I will update the imports in App.tsx to use monetizationService instead.

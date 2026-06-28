import { analyticsService } from '../analytics';
import { economyService } from '../economy';

export interface PurchasableProduct {
  id: string;
  name: string;
  description: string;
  priceUSD: number;
  type: 'coins' | 'gems' | 'bundle' | 'decoration' | 'membership' | 'pass';
  rewards: {
    coins?: number;
    gems?: number;
    materials?: number;
    vip?: boolean;
    pass?: boolean;
  };
}

export const PRODUCT_CATALOG: PurchasableProduct[] = [
  {
    id: 'coins_pack_small',
    name: 'Coin Pack Small',
    description: 'Get a quick boost of cash for construction',
    priceUSD: 0.99,
    type: 'coins',
    rewards: { coins: 2000 }
  },
  {
    id: 'coins_pack_medium',
    name: 'Coin Pack Medium',
    description: 'Establish a steady foundation of cash',
    priceUSD: 4.99,
    type: 'coins',
    rewards: { coins: 12000 }
  },
  {
    id: 'coins_pack_large',
    name: 'Coin Pack Large',
    description: 'Massive vault of coins for your empire',
    priceUSD: 9.99,
    type: 'coins',
    rewards: { coins: 30000 }
  },
  {
    id: 'gems_pack_small',
    name: 'Gem Pack Small',
    description: 'A small pouch of shiny, premium gems',
    priceUSD: 1.99,
    type: 'gems',
    rewards: { gems: 150 }
  },
  {
    id: 'gems_pack_large',
    name: 'Gem Pack Large',
    description: 'A glowing chest stuffed with gems',
    priceUSD: 19.99,
    type: 'gems',
    rewards: { gems: 2000 }
  },
  {
    id: 'starter_bundle',
    name: 'Starter Bundle',
    description: 'Excellent value pack for fresh Mayors',
    priceUSD: 2.99,
    type: 'bundle',
    rewards: { coins: 5000, gems: 250 }
  },
  {
    id: 'builder_bundle',
    name: 'Builder Bundle',
    description: 'Speed up constructions with extra materials',
    priceUSD: 5.99,
    type: 'bundle',
    rewards: { coins: 10000, gems: 500, materials: 100 }
  },
  {
    id: 'mayor_bundle',
    name: 'Mayor Bundle',
    description: 'Ultimate power bundle to fast-track your city',
    priceUSD: 14.99,
    type: 'bundle',
    rewards: { coins: 35000, gems: 1500, materials: 250, vip: true }
  },
  {
    id: 'premium_decoration_pack',
    name: 'Premium Decoration Pack',
    description: 'Unlock aesthetic golden statues and parks',
    priceUSD: 3.99,
    type: 'decoration',
    rewards: { gems: 100 }
  },
  {
    id: 'legendary_building_pack',
    name: 'Legendary Building Pack',
    description: 'Unlocks the mega-futuristic Fusion Power Center',
    priceUSD: 7.99,
    type: 'decoration',
    rewards: { coins: 15000, gems: 500 }
  },
  {
    id: 'vip_membership',
    name: 'VIP Membership (Monthly)',
    description: 'Get continuous boosters, daily rewards x2, and VIP tag',
    priceUSD: 4.99,
    type: 'membership',
    rewards: { vip: true }
  },
  {
    id: 'season_pass',
    name: 'SkyMetropolis Season Pass',
    description: 'Unlocks secondary tier prizes and boosts during events',
    priceUSD: 9.99,
    type: 'pass',
    rewards: { pass: true, gems: 300 }
  }
];

export interface BillingProvider {
  name: string;
  initialize(): Promise<void>;
  purchase(productId: string): Promise<boolean>;
}

// 1. Stripe (Web Platform)
export class StripeWebProvider implements BillingProvider {
  public name = "Stripe Web Payments";

  public async initialize(): Promise<void> {
    console.log("[Stripe] Initializing stripe.js client libraries...");
  }

  public async purchase(productId: string): Promise<boolean> {
    console.log(`[Stripe] Creating checkout session for: ${productId}`);
    // Simulate payment loading
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(`[Stripe] Checkout success for ${productId}!`);
    return true;
  }
}

// 2. Google Play Billing (Android Platform)
export class PlayBillingProvider implements BillingProvider {
  public name = "Google Play Billing";

  public async initialize(): Promise<void> {
    console.log("[PlayBilling] Connecting to Google Play Billing Client service...");
  }

  public async purchase(productId: string): Promise<boolean> {
    console.log(`[PlayBilling] Initiating in-app billing flow for: ${productId}`);
    await new Promise(resolve => setTimeout(resolve, 1200));
    return true;
  }
}

// 3. Apple StoreKit (iOS Platform)
export class StoreKitProvider implements BillingProvider {
  public name = "Apple StoreKit";

  public async initialize(): Promise<void> {
    console.log("[StoreKit] Checking Apple StoreKit payment queue status...");
  }

  public async purchase(productId: string): Promise<boolean> {
    console.log(`[StoreKit] Requesting payment queue transaction for: ${productId}`);
    await new Promise(resolve => setTimeout(resolve, 1400));
    return true;
  }
}

export class BillingService {
  private static instance: BillingService;
  private currentProvider: BillingProvider;
  private purchasedProductIds: string[] = [];

  private constructor() {
    this.currentProvider = new StripeWebProvider();
    this.currentProvider.initialize();
    this.loadPurchases();
  }

  public static getInstance(): BillingService {
    if (!BillingService.instance) {
      BillingService.instance = new BillingService();
    }
    return BillingService.instance;
  }

  private loadPurchases() {
    try {
      const saved = localStorage.getItem('skymetropolis_purchases');
      if (saved) {
        this.purchasedProductIds = JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Failed to load purchases", e);
    }
  }

  private savePurchases() {
    localStorage.setItem('skymetropolis_purchases', JSON.stringify(this.purchasedProductIds));
  }

  public setProvider(providerType: 'stripe' | 'googleplay' | 'storekit') {
    switch (providerType) {
      case 'googleplay':
        this.currentProvider = new PlayBillingProvider();
        break;
      case 'storekit':
        this.currentProvider = new StoreKitProvider();
        break;
      case 'stripe':
      default:
        this.currentProvider = new StripeWebProvider();
        break;
    }
    this.currentProvider.initialize();
    console.log(`[BillingService] Active billing engine swapped to: ${this.currentProvider.name}`);
  }

  public getActiveProviderName(): string {
    return this.currentProvider.name;
  }

  public getPurchasedIds(): string[] {
    return this.purchasedProductIds;
  }

  public async buyProduct(productId: string): Promise<boolean> {
    const product = PRODUCT_CATALOG.find(p => p.id === productId);
    if (!product) {
      analyticsService.logCrash('loading', `Product not found in catalog: ${productId}`);
      return false;
    }

    analyticsService.trackEvent('purchase_started', { 
      product_id: productId, 
      price: product.priceUSD,
      provider: this.currentProvider.name 
    });

    try {
      const success = await this.currentProvider.purchase(productId);
      if (success) {
        // Award the items in our game economy!
        const r = product.rewards;
        if (r.coins) {
          economyService.addCoins(r.coins, 'iap_' + productId);
        }
        if (r.gems) {
          economyService.addGems(r.gems, 'iap_' + productId);
        }
        if (r.materials) {
          const currentEco = economyService.getState();
          economyService.setState({
            resources: {
              ...currentEco.resources,
              materials: currentEco.resources.materials + (r.materials || 0)
            }
          });
        }
        
        // Track permanent items
        if (product.type === 'decoration' || product.type === 'membership' || product.type === 'pass' || product.id.includes('bundle')) {
          if (!this.purchasedProductIds.includes(productId)) {
            this.purchasedProductIds.push(productId);
            this.savePurchases();
          }
        }

        analyticsService.trackEvent('purchase_completed', { 
          product_id: productId, 
          price: product.priceUSD, 
          type: product.type 
        });

        return true;
      } else {
        analyticsService.trackEvent('purchase_failed', { product_id: productId, reason: 'cancelled_by_user' });
        return false;
      }
    } catch (e: any) {
      analyticsService.logCrash('network', `Transaction purchase failed: ${e.message}`);
      analyticsService.trackEvent('purchase_failed', { product_id: productId, reason: 'error', error: e.message });
      return false;
    }
  }

  public isVIP(): boolean {
    return this.purchasedProductIds.includes('vip_membership') || this.purchasedProductIds.includes('mayor_bundle');
  }

  public isSeasonPassOwned(): boolean {
    return this.purchasedProductIds.includes('season_pass');
  }

  public resetPurchases() {
    this.purchasedProductIds = [];
    this.savePurchases();
  }
}

export const billingService = BillingService.getInstance();

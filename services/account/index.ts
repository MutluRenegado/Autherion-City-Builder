/**
 * SkyMetropolis V1 / AtherionHQ Account & User Identity Manager
 * Prepares unified player account architecture across Web, Android, and Desktop.
 */

import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';

export interface AtherionAccountProfile {
  accountId: string;
  displayName: string;
  email?: string;
  accountType: 'guest' | 'verified';
  tier: 'free' | 'pro' | 'vip';
  createdTimestamp: number;
  linkedPlatforms: Array<'web' | 'android' | 'desktop'>;
}

export class AtherionAccountService {
  private static instance: AtherionAccountService;
  private currentAccount: AtherionAccountProfile | null = null;

  private constructor() {
    this.initAccountState();
  }

  public static getInstance(): AtherionAccountService {
    if (!AtherionAccountService.instance) {
      AtherionAccountService.instance = new AtherionAccountService();
    }
    return AtherionAccountService.instance;
  }

  private initAccountState() {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || 'Mayor') : 'Mayor (You)';

    this.currentAccount = {
      accountId: `ath-${uid.substring(0, 8)}`,
      displayName,
      email: user?.email || undefined,
      accountType: user && !user.isAnonymous ? 'verified' : 'guest',
      tier: 'free',
      createdTimestamp: Date.now(),
      linkedPlatforms: ['web', 'android']
    };
  }

  public getProfile(): AtherionAccountProfile | null {
    return this.currentAccount;
  }

  public async upgradeToVerifiedAccount(email: string, pass: string, displayName: string): Promise<boolean> {
    try {
      const user = await firebaseService.registerWithEmail(email, pass, displayName);
      if (user && this.currentAccount) {
        this.currentAccount.accountType = 'verified';
        this.currentAccount.displayName = displayName;
        this.currentAccount.email = email;
        analyticsService.trackEvent('account_verified', { accountId: this.currentAccount.accountId });
        return true;
      }
    } catch (e) {
      console.error("[AtherionAccountService] Verification failed:", e);
    }
    return false;
  }
}

export const atherionAccountService = AtherionAccountService.getInstance();

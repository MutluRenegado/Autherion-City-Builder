/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../../engine/events/EventBus';
import { networkClient } from '../../engine/network/NetworkClient';

export interface PlayerProfile {
  id: string;
  name: string;
  isDev: boolean;
  isOnline: boolean;
  builderRating: number;
  traderRating: number;
}

export const DEV_ACCOUNTS: PlayerProfile[] = [
  { id: 'dev_001', name: 'Developer001', isDev: true, isOnline: false, builderRating: 1500, traderRating: 1200 },
  { id: 'dev_002', name: 'Developer002', isDev: true, isOnline: false, builderRating: 2000, traderRating: 800 },
  { id: 'dev_003', name: 'Developer003', isDev: true, isOnline: false, builderRating: 900, traderRating: 2100 }
];

class AuthService {
  private currentProfile: PlayerProfile | null = null;

  public getCurrentProfile(): PlayerProfile | null {
    return this.currentProfile;
  }

  public loginAsDev(devId: string): void {
    const dev = DEV_ACCOUNTS.find(d => d.id === devId);
    if (dev) {
      this.currentProfile = { ...dev, isOnline: true };
      networkClient.setLocalClientId(this.currentProfile.id);
      console.log(`[AuthService] Logged in as ${this.currentProfile.name}`);
      
      // Broadcast presence
      networkClient.dispatchCommand('CMD_PRESENCE_UPDATE', { status: 'online' });
      eventBus.emit('AUTH_STATE_CHANGED', this.currentProfile);
    }
  }

  public loginAsGuest(): void {
    this.currentProfile = {
      id: `guest_${Math.floor(Math.random() * 10000)}`,
      name: 'Guest Player',
      isDev: false,
      isOnline: true,
      builderRating: 0,
      traderRating: 0
    };
    networkClient.setLocalClientId(this.currentProfile.id);
    console.log(`[AuthService] Logged in as Guest`);
    
    networkClient.dispatchCommand('CMD_PRESENCE_UPDATE', { status: 'online' });
    eventBus.emit('AUTH_STATE_CHANGED', this.currentProfile);
  }

  public logout(): void {
    if (this.currentProfile) {
      networkClient.dispatchCommand('CMD_PRESENCE_UPDATE', { status: 'offline' });
      console.log(`[AuthService] Logged out ${this.currentProfile.name}`);
    }
    this.currentProfile = null;
    eventBus.emit('AUTH_STATE_CHANGED', null);
  }
}

export const authService = new AuthService();

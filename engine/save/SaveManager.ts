/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { engine } from '../EngineCore';
import { eventBus } from '../events/EventBus';

export interface SaveMetaData {
  version: number;
  timestamp: number;
  checksum: string;
}

export interface SavePayload {
  meta: SaveMetaData;
  world: {
    width: number;
    height: number;
    tiles: any[];
  };
  economy: any;
}

export class SaveManager {
  private static readonly CURRENT_VERSION = 1;
  private static readonly STORAGE_KEY = 'skymetropolis_save_v1';

  private static computeChecksum(dataStr: string): string {
    let hash = 0;
    for (let i = 0; i < dataStr.length; i++) {
      const char = dataStr.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return hash.toString(16);
  }

  public static saveGame(): boolean {
    try {
      const grid = engine.world.toGrid();
      const payloadData = {
        world: {
          width: engine.world.getWidth(),
          height: engine.world.getHeight(),
          tiles: grid.flat(),
        },
        economy: (window as any).economyService ? (window as any).economyService.getState() : {}
      };

      const rawJson = JSON.stringify(payloadData);
      const checksum = this.computeChecksum(rawJson);

      const fullPayload: SavePayload = {
        meta: {
          version: this.CURRENT_VERSION,
          timestamp: Date.now(),
          checksum,
        },
        world: payloadData.world,
        economy: payloadData.economy
      };

      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(fullPayload));
      eventBus.emit('GAME_SAVED', { timestamp: fullPayload.meta.timestamp });
      return true;
    } catch (e) {
      console.error('[SaveManager] Failed to save game state:', e);
      return false;
    }
  }

  public static loadGame(): SavePayload | undefined {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return undefined;

      const payload: SavePayload = JSON.parse(raw);

      // Verify checksum
      const rawWorldJson = JSON.stringify({ world: payload.world, economy: payload.economy });
      const computed = this.computeChecksum(rawWorldJson);
      if (computed !== payload.meta.checksum) {
        console.warn('[SaveManager] Checksum mismatch detected! Save file may be altered or corrupted.');
      }

      eventBus.emit('GAME_LOADED', { timestamp: payload.meta.timestamp });
      return payload;
    } catch (e) {
      console.error('[SaveManager] Failed to load game state:', e);
      return undefined;
    }
  }
}

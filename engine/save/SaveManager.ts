/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { engine } from '../EngineCore';
import { eventBus } from '../events/EventBus';
import { citizenData } from '../data/CitizenDataStore';
import { governmentService } from '../../services/government';
import { researchService } from '../../services/research';
import { historyService } from '../../services/history';
import { prestigeService } from '../../services/prestige';
import { storytellerService } from '../storyteller/StorytellerService';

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
  commerce: any;
  progression: any;
  population: any[];
  government: any;
  research: any;
  history: any;
  prestige: any;
  storyteller: any;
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
        economy: (window as any).economyService ? (window as any).economyService.getState() : {},
        commerce: (window as any).commerceService ? (window as any).commerceService.getState() : {},
        progression: (window as any).progressionService ? (window as any).progressionService.getState() : {},
        population: citizenData.serialize(),
        government: governmentService.getState(),
        research: researchService.getState(),
        history: historyService.getState(),
        prestige: prestigeService.getState(),
        storyteller: storytellerService.chronicleManager.getMemory()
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
        economy: payloadData.economy,
        commerce: payloadData.commerce,
        progression: payloadData.progression,
        population: payloadData.population,
        government: payloadData.government,
        research: payloadData.research,
        history: payloadData.history,
        prestige: payloadData.prestige,
        storyteller: payloadData.storyteller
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

      if (payload.population) citizenData.deserialize(payload.population);
      if (payload.government) governmentService.loadState(payload.government);
      if (payload.research) researchService.loadState(payload.research);
      if (payload.history) historyService.loadState(payload.history);
      if (payload.prestige) prestigeService.loadState(payload.prestige);
      if (payload.storyteller) storytellerService.chronicleManager.loadMemory(payload.storyteller);

      eventBus.emit('GAME_LOADED', { timestamp: payload.meta.timestamp });

      // Offline Catchup
      const now = Date.now();
      const offlineMs = now - payload.meta.timestamp;
      if (offlineMs > 0 && typeof engine !== 'undefined' && engine.loop) {
        // We delay the catchup slightly to ensure all services have parsed their state
        setTimeout(() => {
          engine.loop.processOfflineCatchup(offlineMs);
        }, 100);
      }

      return payload;
    } catch (e) {
      console.error('[SaveManager] Failed to load game state:', e);
      return undefined;
    }
  }
}

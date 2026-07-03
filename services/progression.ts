/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PROGRESSION_CONFIG } from '../config/progression/progression.config';
import { BuildingType } from '../types';
import { DEMO_CONFIG } from '../config/demoConfig';

export interface ProgressionState {
  xp: number;
  level: number;
  era: number;
  completedEras: number[];
  unlockedBuildings: BuildingType[];
  statistics: {
    buildingsBuilt: number;
    moneyEarned: number;
    citiesCreated: number;
  };
}

export interface ProgressionEventMap {
  'XP_GAINED': { amount: number; reason: string; totalXp: number };
  'LEVEL_UP': { oldLevel: number; newLevel: number };
  'ERA_COMPLETE': { oldEra: number; newEra: number };
  'BUILDING_UNLOCKED': { building: BuildingType };
}

type EventCallback<K extends keyof ProgressionEventMap> = (payload: ProgressionEventMap[K]) => void;

class ProgressionService {
  private state: ProgressionState;
  private listeners: { [K in keyof ProgressionEventMap]?: EventCallback<K>[] } = {};

  constructor() {
    this.state = this.getDefaultState();
  }

  private getDefaultState(): ProgressionState {
    return {
      xp: 0,
      level: 1,
      era: 1,
      completedEras: [],
      unlockedBuildings: this.calculateUnlockedBuildings(1),
      statistics: {
        buildingsBuilt: 0,
        moneyEarned: 0,
        citiesCreated: 0
      }
    };
  }

  // Event Emitter Logic
  public on<K extends keyof ProgressionEventMap>(event: K, callback: EventCallback<K>) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]!.push(callback);
  }

  public off<K extends keyof ProgressionEventMap>(event: K, callback: EventCallback<K>) {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event]!.filter(cb => cb !== callback) as any;
  }

  private emit<K extends keyof ProgressionEventMap>(event: K, payload: ProgressionEventMap[K]) {
    if (this.listeners[event]) {
      this.listeners[event]!.forEach(cb => cb(payload));
    }
  }

  // Core Progression Methods
  public addXp(amount: number, reason: string) {
    if (this.state.level >= PROGRESSION_CONFIG.MAX_LEVEL) return; // Max level reached

    this.state.xp += amount;
    this.emit('XP_GAINED', { amount, reason, totalXp: this.state.xp });

    this.checkLevelUp();
  }

  private checkLevelUp() {
    let newLevel = this.state.level;
    let xpRequired = PROGRESSION_CONFIG.LEVELS[newLevel].requiredXp;

    while (this.state.xp >= xpRequired && newLevel < PROGRESSION_CONFIG.MAX_LEVEL) {
      const isDemo = typeof window !== 'undefined' && (window as any).isDemoMode === true;
      if (isDemo && newLevel >= DEMO_CONFIG.maxLevel) {
        break;
      }
      this.state.xp -= xpRequired;
      newLevel++;
      if (newLevel < PROGRESSION_CONFIG.MAX_LEVEL) {
        xpRequired = PROGRESSION_CONFIG.LEVELS[newLevel].requiredXp;
      }
    }

    if (newLevel > this.state.level) {
      const oldLevel = this.state.level;
      this.state.level = newLevel;
      
      const oldEra = this.state.era;
      const newEra = PROGRESSION_CONFIG.LEVELS[newLevel].era;
      this.state.era = newEra;

      // Unlocks
      const oldUnlocks = this.state.unlockedBuildings;
      const newUnlocks = this.calculateUnlockedBuildings(newLevel);
      
      const newlyUnlocked = newUnlocks.filter(b => !oldUnlocks.includes(b));
      this.state.unlockedBuildings = newUnlocks;

      this.emit('LEVEL_UP', { oldLevel, newLevel });

      newlyUnlocked.forEach(building => {
        this.emit('BUILDING_UNLOCKED', { building });
      });

      if (newEra > oldEra) {
        if (!this.state.completedEras.includes(oldEra)) {
          this.state.completedEras.push(oldEra);
        }
        this.emit('ERA_COMPLETE', { oldEra, newEra });
      }
    }
  }

  private calculateUnlockedBuildings(level: number): BuildingType[] {
    const unlocks: BuildingType[] = [];
    for (const [type, config] of Object.entries(PROGRESSION_CONFIG.UNLOCKS.BUILDINGS)) {
      if (level >= config.unlockedAtLevel) {
        unlocks.push(config.type as BuildingType);
      }
    }
    return unlocks;
  }

  // Statistics Tracking
  public trackBuildingBuilt() {
    this.state.statistics.buildingsBuilt++;
  }

  public trackMoneyEarned(amount: number) {
    this.state.statistics.moneyEarned += amount;
  }

  public trackCityCreated() {
    this.state.statistics.citiesCreated++;
  }

  // Getters
  public getState(): ProgressionState {
    return { ...this.state };
  }

  public getNextLevelXp(): number {
    if (this.state.level >= PROGRESSION_CONFIG.MAX_LEVEL) return 0;
    return PROGRESSION_CONFIG.LEVELS[this.state.level].requiredXp;
  }

  public getProgressPercentage(): number {
    if (this.state.level >= PROGRESSION_CONFIG.MAX_LEVEL) return 100;
    const req = this.getNextLevelXp();
    return Math.min(100, Math.max(0, (this.state.xp / req) * 100));
  }

  // Save / Load
  public setState(savedState: Partial<ProgressionState>) {
    this.state = {
      ...this.getDefaultState(),
      ...savedState,
      statistics: {
        ...this.getDefaultState().statistics,
        ...(savedState.statistics || {})
      }
    };
  }

  public resetProgress() {
    this.state = this.getDefaultState();
  }
}

export const progressionService = new ProgressionService();

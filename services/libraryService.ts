/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DiscoveryState, LibraryState } from '../components/library/data/libraryTypes';
import { eventBus } from '../engine/events/EventBus';
import { progressionService } from './progression';
import { marketService } from './market';
import { researchService } from './research';
import { prestigeService } from './prestige';
import { historyService } from './history';
import { ENCYCLOPEDIA_ENTRIES } from '../components/library/data/encyclopediaData';

type LibraryListener = (state: LibraryState) => void;

class LibraryService {
  private state: LibraryState = {
    discovered: {},
    favorites: [],
    recentlyViewed: [],
    searchHistory: [],
    viewedNewUnlocks: []
  };

  private listeners: LibraryListener[] = [];

  constructor() {
    this.initializeService();
  }

  private initializeService() {
    // Load from local storage
    try {
      const isDemo = (window as any).isDemoMode;
      const key = isDemo ? 'skymetropolis_demo_library' : 'skymetropolis_library';
      const saved = localStorage.getItem(key);
      if (saved) {
        this.state = JSON.parse(saved);
        // Ensure all sub-fields are present
        if (!this.state.discovered) this.state.discovered = {};
        if (!this.state.favorites) this.state.favorites = [];
        if (!this.state.recentlyViewed) this.state.recentlyViewed = [];
        if (!this.state.searchHistory) this.state.searchHistory = [];
        if (!this.state.viewedNewUnlocks) this.state.viewedNewUnlocks = [];
      } else {
        this.state = this.getDefaultState();
      }
    } catch (e) {
      console.error('[LibraryService] Failed to load library state:', e);
      this.state = this.getDefaultState();
    }

    this.setupAutoDiscovery();
  }

  private getDefaultState(): LibraryState {
    const discovered: Record<string, DiscoveryState> = {};
    
    // Discover base overview entries by default
    discovered['world_intro'] = 'discovered';
    discovered['story_overview'] = 'discovered';
    discovered['gameplay_loop'] = 'discovered';
    discovered['victory_cond'] = 'discovered';
    discovered['beginner_guide'] = 'discovered';
    discovered['economy_guide'] = 'discovered';
    discovered['help_guide'] = 'discovered';

    // Discover first civilization (Atherion) and leader
    discovered['civ_atherion'] = 'discovered';
    discovered['leader_kaelion'] = 'discovered';
    discovered['leader_isara'] = 'discovered';

    // Discover first unit
    discovered['unit_builder'] = 'discovered';

    return {
      discovered,
      favorites: [],
      recentlyViewed: [],
      searchHistory: [],
      viewedNewUnlocks: ['world_intro', 'story_overview', 'gameplay_loop', 'victory_cond', 'beginner_guide', 'economy_guide', 'help_guide', 'civ_atherion', 'leader_kaelion', 'leader_isara', 'unit_builder']
    };
  }

  private setupAutoDiscovery() {
    // 1. Discover civilizations and leaders on level milestones
    progressionService.on('LEVEL_UP', (data) => {
      const lvl = data.newLevel;
      this.checkLevelMilestones(lvl);
    });

    // Also check on start
    setTimeout(() => {
      const state = progressionService.getState();
      if (state) {
        this.checkLevelMilestones(state.level);
        // Discover already unlocked buildings
        state.unlockedBuildings.forEach((bType) => {
          this.discoverBuilding(bType as string, 'researched');
        });
      }
      
      // Discover researched techs
      const resState = researchService.getState();
      if (resState) {
        Object.entries(resState.techTree).forEach(([id, tech]) => {
          if (tech.unlocked) {
            this.discoverTech(id, 'researched');
          }
        });
      }

      // Discover unlocked achievements
      const prestigeState = prestigeService.getState();
      if (prestigeState) {
        prestigeState.achievements.forEach((achId) => {
          this.discoverAchievement(achId, 'researched');
        });
      }
    }, 1000);

    // 2. Discover buildings when unlocked or constructed
    progressionService.on('BUILDING_UNLOCKED', (data) => {
      this.discoverBuilding(data.building as string, 'researched');
    });

    eventBus.on('TILE_CHANGED', (data) => {
      if (data.buildingType && data.buildingType !== 'None') {
        this.discoverBuilding(data.buildingType as string, 'mastered');
      }
    });

    // 3. Discover techs when unlocked
    eventBus.on('TECH_UNLOCKED', (data) => {
      this.discoverTech(data.techId, 'researched');
    });

    // 4. Discover achievements when completed
    eventBus.on('PRESTIGE_UPDATED', () => {
      const pState = prestigeService.getState();
      pState.achievements.forEach((achId) => {
        this.discoverAchievement(achId, 'researched');
      });
    });

    // 5. Discover resources when added to inventory
    marketService.subscribe((mState) => {
      Object.entries(mState.inventory).forEach(([resId, amount]) => {
        if (amount > 0) {
          this.discoverResource(resId);
        }
      });
    });

    // 6. Discover Chronicle events on logging
    eventBus.on('HISTORY_UPDATED', (evt: any) => {
      if (evt && evt.id) {
        this.discoverEntry(evt.id, 'discovered');
      }
    });
  }

  private checkLevelMilestones(level: number) {
    // Milestones: Zephyr level 5, Aurora level 12, Vulkan level 20, Vanguard level 30
    if (level >= 5) {
      this.discoverEntry('civ_zephyr', 'discovered');
      this.discoverEntry('leader_sterling', 'discovered');
      this.discoverEntry('unit_farmer', 'discovered');
    }
    if (level >= 12) {
      this.discoverEntry('civ_aurora', 'discovered');
      this.discoverEntry('leader_vaelen', 'discovered');
      this.discoverEntry('unit_miner', 'discovered');
      this.discoverEntry('diplomacy_guide', 'discovered');
      this.discoverEntry('combat_guide', 'discovered');
    }
    if (level >= 20) {
      this.discoverEntry('civ_vulkan', 'discovered');
      this.discoverEntry('leader_drake', 'discovered');
      this.discoverEntry('unit_swordsman', 'discovered');
      this.discoverEntry('unit_archer', 'discovered');
    }
    if (level >= 25) {
      this.discoverEntry('unit_balloon', 'discovered');
    }
  }

  private discoverBuilding(buildingType: string, state: DiscoveryState = 'discovered') {
    const id = `building_${buildingType}`;
    // If it's building_None, skip
    if (buildingType === 'None') return;
    this.discoverEntry(id, state);
  }

  private discoverTech(techId: string, state: DiscoveryState = 'discovered') {
    const id = `tech_${techId}`;
    this.discoverEntry(id, state);
  }

  private discoverResource(resId: string) {
    const id = `resource_${resId}`;
    this.discoverEntry(id, 'discovered');
  }

  private discoverAchievement(achId: string, state: DiscoveryState = 'discovered') {
    // If achievement starts with ach_, use it, otherwise format
    const id = achId.startsWith('ach_') ? achId : `ach_${achId}`;
    this.discoverEntry(id, state);
  }

  public discoverEntry(id: string, state: DiscoveryState = 'discovered') {
    const current = this.state.discovered[id];
    // Mastered override researched, researched override discovered
    const ranks = { hidden: 0, discovered: 1, researched: 2, mastered: 3 };
    const currentRank = current ? ranks[current] : 0;
    const newRank = ranks[state];

    if (newRank > currentRank) {
      this.state.discovered[id] = state;
      this.saveState();
      this.notify();
    }
  }

  // Getters
  public getState(): LibraryState {
    return { ...this.state };
  }

  // Favorites
  public toggleFavorite(id: string): boolean {
    const index = this.state.favorites.indexOf(id);
    let isFav = false;
    if (index === -1) {
      this.state.favorites.push(id);
      isFav = true;
    } else {
      this.state.favorites.splice(index, 1);
    }
    this.saveState();
    this.notify();
    return isFav;
  }

  public isFavorite(id: string): boolean {
    return this.state.favorites.includes(id);
  }

  // Recently Viewed
  public addToRecentlyViewed(id: string) {
    this.state.recentlyViewed = this.state.recentlyViewed.filter(x => x !== id);
    this.state.recentlyViewed.unshift(id);
    if (this.state.recentlyViewed.length > 8) {
      this.state.recentlyViewed.pop();
    }
    
    // Auto-view "new" notification
    this.markAsViewed(id);
    
    this.saveState();
    this.notify();
  }

  // Mark viewed (clears "New" badge)
  public markAsViewed(id: string) {
    if (!this.state.viewedNewUnlocks.includes(id)) {
      this.state.viewedNewUnlocks.push(id);
      this.saveState();
      this.notify();
    }
  }

  public isNew(id: string): boolean {
    const isDiscovered = this.state.discovered[id] !== undefined;
    const isViewed = this.state.viewedNewUnlocks.includes(id);
    return isDiscovered && !isViewed;
  }

  // Search History
  public addSearchQuery(query: string) {
    if (!query.trim()) return;
    this.state.searchHistory = this.state.searchHistory.filter(x => x !== query);
    this.state.searchHistory.unshift(query);
    if (this.state.searchHistory.length > 5) {
      this.state.searchHistory.pop();
    }
    this.saveState();
    this.notify();
  }

  // Persistence
  private saveState() {
    try {
      const isDemo = (window as any).isDemoMode;
      const key = isDemo ? 'skymetropolis_demo_library' : 'skymetropolis_library';
      localStorage.setItem(key, JSON.stringify(this.state));
    } catch (e) {
      console.error('[LibraryService] Failed to save state to localStorage:', e);
    }
  }

  // Observers
  public subscribe(listener: LibraryListener): () => void {
    this.listeners.push(listener);
    // Initial emission
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l(this.state));
  }

  public resetProgress() {
    this.state = this.getDefaultState();
    this.saveState();
    this.notify();
  }

  public loadDemoState() {
    const discovered: Record<string, DiscoveryState> = {};
    
    // Discover all static entries
    Object.keys(ENCYCLOPEDIA_ENTRIES).forEach(id => {
      discovered[id] = 'discovered';
    });

    // Mark civs, leaders, units, achievements as discovered/researched/mastered
    discovered['civ_atherion'] = 'discovered';
    discovered['civ_zephyr'] = 'discovered';
    discovered['civ_vulkan'] = 'discovered';
    discovered['civ_aurora'] = 'discovered';

    discovered['leader_kaelion'] = 'discovered';
    discovered['leader_isara'] = 'discovered';
    discovered['leader_sterling'] = 'discovered';
    discovered['leader_drake'] = 'discovered';
    discovered['leader_vaelen'] = 'discovered';

    discovered['unit_builder'] = 'discovered';
    discovered['unit_farmer'] = 'discovered';
    discovered['unit_miner'] = 'discovered';
    discovered['unit_swordsman'] = 'discovered';
    discovered['unit_archer'] = 'discovered';
    discovered['unit_balloon'] = 'discovered';
    discovered['unit_engineer'] = 'discovered';
    discovered['unit_settler'] = 'discovered';
    discovered['unit_cavalry'] = 'discovered';
    discovered['unit_navy'] = 'discovered';

    // Mark all buildings as mastered
    const buildingTypes = ['Road', 'Residential', 'LumberCamp', 'Mine', 'Farm', 'WaterPump', 'Workshop', 'Blacksmith', 'Mill', 'Bakery', 'Market', 'Park', 'Services', 'Decorations'];
    buildingTypes.forEach(bType => {
      discovered[`building_${bType}`] = 'mastered';
    });

    // Mark all resources as discovered
    const resourceTypes = ['Wood', 'Stone', 'Coal', 'IronOre', 'Water', 'Firewood', 'Grain', 'Fish', 'Meat', 'Bread', 'Flour', 'IronTools', 'HandTools', 'Steel', 'Furniture', 'Weapons'];
    resourceTypes.forEach(resId => {
      discovered[`resource_${resId}`] = 'discovered';
    });

    // Mark techs
    discovered['tech_agriculture'] = 'mastered';
    discovered['tech_metallurgy'] = 'researched';
    discovered['tech_machinery'] = 'discovered';
    discovered['tech_aviation'] = 'discovered';

    // Mark achievements
    discovered['ach_founder'] = 'researched';
    discovered['ach_tycoon'] = 'researched';
    discovered['ach_scientist'] = 'researched';
    discovered['ach_hidden'] = 'discovered';
    discovered['ach_legendary'] = 'discovered';

    // Guides
    discovered['economy_guide'] = 'discovered';
    discovered['diplomacy_guide'] = 'discovered';
    discovered['combat_guide'] = 'discovered';
    discovered['help_guide'] = 'discovered';

    // Add dynamic chronicle entry IDs
    historyService.getEvents().forEach(evt => {
      discovered[evt.id] = 'discovered';
    });

    this.state = {
      discovered,
      favorites: ['building_Market', 'resource_Steel', 'tech_metallurgy'],
      recentlyViewed: ['world_intro', 'economy_guide'],
      searchHistory: ['Market', 'Steel'],
      viewedNewUnlocks: Object.keys(discovered)
    };
    this.saveState();
    this.notify();
  }
}

export const libraryService = new LibraryService();
export default libraryService;

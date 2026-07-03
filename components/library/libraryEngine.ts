/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LibraryEntry, DiscoveryState } from './data/libraryTypes';
import { ENCYCLOPEDIA_ENTRIES } from './data/encyclopediaData';
import { BUILDINGS } from '../../constants';
import { BuildingType, Grid } from '../../types';
import { BUILDING_UNLOCKS } from '../../config/progression/buildings.config';
import { RESOURCES, ResourceCategory } from '../../config/economy/resources.config';
import { INDUSTRIES } from '../../config/economy/industries.config';
import { RECIPES } from '../../config/economy/recipes.config';
import { libraryService } from '../../services/libraryService';
import { researchService } from '../../services/research';
import { marketService } from '../../services/market';
import { historyService } from '../../services/history';
import { PROGRESSION_CONFIG } from '../../config/progression/progression.config';

// Emoji maps for resources
const RESOURCE_EMOJIS: Record<string, string> = {
  Wood: '🪵',
  Stone: '🪨',
  Coal: '🕳️',
  IronOre: '🪙',
  Water: '💧',
  Firewood: '🔥',
  Grain: '🌾',
  Fish: '🐟',
  Meat: '🥩',
  Bread: '🍞',
  Flour: '🥣',
  IronTools: '🛠️',
  HandTools: '🔨',
  Steel: '⛓️',
  Furniture: '🪑',
  Weapons: '⚔️'
};

const BUILDING_EMOJIS: Record<BuildingType, string> = {
  [BuildingType.None]: '🧹',
  [BuildingType.Road]: '🛣️',
  [BuildingType.Residential]: '🏠',
  [BuildingType.LumberCamp]: '🪵',
  [BuildingType.Mine]: '⛏️',
  [BuildingType.Farm]: '🌾',
  [BuildingType.WaterPump]: '💧',
  [BuildingType.Workshop]: '🏭',
  [BuildingType.Blacksmith]: '🛠️',
  [BuildingType.Mill]: '⚙️',
  [BuildingType.Bakery]: '🍞',
  [BuildingType.Market]: '⚖️',
  [BuildingType.Park]: '🌳',
  [BuildingType.Services]: '🏥',
  [BuildingType.Decorations]: '🏺'
};

// Maps building type to encyclopedia category
const BUILDING_CATEGORIES: Record<BuildingType, string> = {
  [BuildingType.None]: 'System',
  [BuildingType.Road]: 'Infrastructure',
  [BuildingType.Residential]: 'Housing',
  [BuildingType.LumberCamp]: 'Production',
  [BuildingType.Mine]: 'Production',
  [BuildingType.Farm]: 'Food',
  [BuildingType.WaterPump]: 'Infrastructure',
  [BuildingType.Workshop]: 'Production',
  [BuildingType.Blacksmith]: 'Production',
  [BuildingType.Mill]: 'Food',
  [BuildingType.Bakery]: 'Food',
  [BuildingType.Market]: 'Commerce',
  [BuildingType.Park]: 'Culture',
  [BuildingType.Services]: 'Government',
  [BuildingType.Decorations]: 'Culture'
};

// Lazy cache for encyclopedia details
const detailsCache: Record<string, any> = {};

export const getEntryDiscoveryState = (id: string, currentLevel: number): DiscoveryState => {
  const savedState = libraryService.getState().discovered[id];
  if (savedState) return savedState;

  // Evaluate default visibility for dynamically generated items
  if (id.startsWith('building_')) {
    const bType = id.replace('building_', '') as BuildingType;
    const unlock = BUILDING_UNLOCKS[bType];
    if (unlock) {
      if (currentLevel >= unlock.unlockedAtLevel) return 'discovered';
      // If close to unlock (within 3 levels), show as discovered but locked, else keep hidden
      if (currentLevel >= unlock.unlockedAtLevel - 3) return 'hidden'; // wait, hidden means it shows ???
    }
  }

  if (id.startsWith('tech_')) {
    const techId = id.replace('tech_', '');
    const tech = researchService.getState().techTree[techId];
    if (tech) {
      if (tech.unlocked) return 'researched';
      // If prereqs are unlocked, show as discovered but locked
      const deps = tech.dependencies || [];
      const hasDeps = deps.every(depId => researchService.getState().techTree[depId]?.unlocked);
      if (hasDeps || deps.length === 0) return 'discovered';
    }
  }

  if (id.startsWith('resource_')) {
    const resId = id.replace('resource_', '');
    const isBasic = ['Wood', 'Water', 'Stone'].includes(resId);
    if (isBasic) return 'discovered';
  }

  if (id.startsWith('era_')) {
    const eraId = parseInt(id.replace('era_', ''));
    const eraConfig = PROGRESSION_CONFIG.ERAS[eraId];
    if (eraConfig) {
      const activeEra = Math.ceil(currentLevel / 10);
      if (eraId <= activeEra) return 'researched';
      if (eraId === activeEra + 1) return 'discovered';
    }
  }

  return 'hidden';
};

// Lazy loader and cache binder
export const fetchEntryDetails = async (id: string): Promise<Record<string, any>> => {
  if (detailsCache[id]) {
    return detailsCache[id];
  }

  // Simulate lazy load from static database
  const entry = ENCYCLOPEDIA_ENTRIES[id];
  let details: Record<string, any> = {};
  
  if (entry) {
    details = entry.details;
  } else if (id.startsWith('building_')) {
    const bType = id.replace('building_', '') as BuildingType;
    const bConfig = BUILDINGS[bType];
    const unlock = BUILDING_UNLOCKS[bType];
    const indConfig = INDUSTRIES[bType];
    
    details = {
      cost: bConfig.cost,
      workersReq: bConfig.workersReq || 0,
      popGen: bConfig.popGen || 0,
      incomeGen: bConfig.incomeGen || 0,
      housingCap: bConfig.housingCap || 0,
      storageCap: indConfig?.maxStorage || 0,
      unlockedAtLevel: unlock?.unlockedAtLevel || 1,
      maintenanceCost: Math.floor(bConfig.cost * 0.05) || 1,
      upgradePath: bType === BuildingType.Workshop ? 'Blacksmith' : 'None',
      recipe: indConfig ? RECIPES[indConfig.defaultRecipeId] : null
    };
  } else if (id.startsWith('resource_')) {
    const resId = id.replace('resource_', '');
    const resConfig = RESOURCES[resId];
    
    // Find producer buildings
    const producers: string[] = [];
    const consumers: string[] = [];
    
    Object.entries(INDUSTRIES).forEach(([bType, ind]) => {
      const recipe = RECIPES[ind.defaultRecipeId];
      if (recipe) {
        if (recipe.outputs.some(o => o.resourceId === resId)) {
          producers.push(BUILDINGS[bType as BuildingType]?.name);
        }
        if (recipe.inputs.some(i => i.resourceId === resId)) {
          consumers.push(BUILDINGS[bType as BuildingType]?.name);
        }
      }
    });

    details = {
      baseValue: resConfig?.baseValue || 0,
      weight: resConfig?.weight || 0,
      volatility: resConfig?.volatility || 0,
      producers,
      consumers
    };
  }

  detailsCache[id] = details;
  return details;
};

// Merges encyclopedia, buildings, resources, technologies, and chronicles dynamically
export const getActiveLibraryEntries = (grid: Grid, level: number): LibraryEntry[] => {
  const entries: LibraryEntry[] = [];

  // 1. Static entries (Overview, Leaders, Civs, Units, Achievements, Guides)
  Object.values(ENCYCLOPEDIA_ENTRIES).forEach(entry => {
    // Only display if unlocked/discovered
    const state = getEntryDiscoveryState(entry.id, level);
    if (state !== 'hidden') {
      entries.push(entry);
    }
  });

  // 2. Dynamically map Buildings
  Object.entries(BUILDINGS).forEach(([bType, bConfig]) => {
    if (bType === BuildingType.None) return; // Skip bulldoze in encyclopedia
    const id = `building_${bType}`;
    const state = getEntryDiscoveryState(id, level);
    
    if (state !== 'hidden') {
      const unlock = BUILDING_UNLOCKS[bType as BuildingType];
      const era = unlock ? Math.ceil(unlock.unlockedAtLevel / 10) : 1;
      
      const relatedIds: string[] = [];
      const indConfig = INDUSTRIES[bType as BuildingType];
      if (indConfig) {
        const recipe = RECIPES[indConfig.defaultRecipeId];
        if (recipe) {
          recipe.outputs.forEach(o => relatedIds.push(`resource_${o.resourceId}`));
          recipe.inputs.forEach(i => relatedIds.push(`resource_${i.resourceId}`));
        }
      }

      entries.push({
        id,
        name: bConfig.name,
        type: 'building',
        category: BUILDING_CATEGORIES[bType as BuildingType] || 'Infrastructure',
        description: bConfig.description,
        icon: BUILDING_EMOJIS[bType as BuildingType] || '🏗️',
        era: Math.max(1, era),
        relatedIds,
        details: {}
      });
    }
  });

  // 3. Dynamically map Resources
  Object.entries(RESOURCES).forEach(([resId, resConfig]) => {
    const id = `resource_${resId}`;
    const state = getEntryDiscoveryState(id, level);
    
    if (state !== 'hidden') {
      // Find related building ID
      const relatedIds: string[] = [];
      Object.entries(INDUSTRIES).forEach(([bType, ind]) => {
        const recipe = RECIPES[ind.defaultRecipeId];
        if (recipe && (recipe.outputs.some(o => o.resourceId === resId) || recipe.inputs.some(i => i.resourceId === resId))) {
          relatedIds.push(`building_${bType}`);
        }
      });

      let era = 1;
      if (resConfig.category === ResourceCategory.Processed) era = 2;
      if (resConfig.category === ResourceCategory.Luxury || resConfig.category === ResourceCategory.Military) era = 3;

      entries.push({
        id,
        name: resConfig.name,
        type: 'resource',
        category: `${resConfig.category} Resource`,
        description: `Critical commodity used for ${resConfig.category.toLowerCase()} chains in Atherion.`,
        icon: RESOURCE_EMOJIS[resId] || '📦',
        era,
        relatedIds,
        details: {}
      });
    }
  });

  // 4. Dynamically map Technologies
  const techTree = researchService.getState().techTree;
  Object.entries(techTree).forEach(([techId, techNode]) => {
    const id = `tech_${techId}`;
    const state = getEntryDiscoveryState(id, level);
    
    if (state !== 'hidden') {
      const relatedIds: string[] = [];
      if (techId === 'agriculture') {
        relatedIds.push('building_Farm');
        relatedIds.push('building_Mill');
      } else if (techId === 'metallurgy') {
        relatedIds.push('building_Mine');
        relatedIds.push('building_Blacksmith');
      }

      entries.push({
        id,
        name: techNode.name,
        type: 'tech',
        category: 'Technology',
        description: techNode.description,
        icon: '🔬',
        era: techId === 'agriculture' ? 1 : 2,
        relatedIds,
        details: {}
      });
    }
  });

  // 5. Dynamically map Chronicles (from History log)
  const historyEvents = historyService.getEvents();
  historyEvents.forEach(evt => {
    entries.push({
      id: evt.id,
      name: evt.title,
      type: 'chronicle',
      category: 'Timeline Record',
      description: `Logged on Day ${evt.day}: ${evt.description}`,
      icon: evt.type === 'ERA_CHANGE' ? '🏛️' : evt.type === 'RESEARCH' ? '🔬' : evt.type === 'ECONOMIC_CRASH' ? '📉' : '📜',
      era: Math.max(1, Math.ceil(evt.day / 20)),
      details: {
        content: evt.description,
        day: evt.day,
        type: evt.type,
        timestamp: evt.timestamp
      }
    });
  });

  // 6. Dynamically map Eras
  Object.values(PROGRESSION_CONFIG.ERAS).forEach(eraConfig => {
    const activeEra = Math.ceil(level / 10);
    if (eraConfig.id <= Math.max(activeEra + 1, 4) || level >= 35) {
      const id = `era_${eraConfig.id}`;
      entries.push({
        id,
        name: eraConfig.name,
        type: 'era',
        category: 'Era Codex',
        description: eraConfig.description,
        icon: '🏛️',
        era: eraConfig.id,
        details: {
          content: `${eraConfig.name}: ${eraConfig.description}\n\nThis era runs from Level ${eraConfig.startLevel} to Level ${eraConfig.endLevel}. Unlock it to advance your city build options.`
        }
      });
    }
  });

  return entries;
};

// Computes real-time economic rates per minute by analyzing the grid layout
export const computeRealTimeEconomicStats = (
  grid: Grid,
  resourceId: string,
  marketPrices: Record<string, number>,
  marketInventory: Record<string, number>
) => {
  // Count active production structures on grid
  const counts: Record<BuildingType, number> = {} as any;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const type = grid[y][x].buildingType;
      if (type !== BuildingType.None) {
        counts[type] = (counts[type] || 0) + 1;
      }
    }
  }

  let prodPerMin = 0;
  let consPerMin = 0;

  // Iterate over industries to compute inputs and outputs
  Object.entries(INDUSTRIES).forEach(([bType, ind]) => {
    const numBuildings = counts[bType as BuildingType] || 0;
    if (numBuildings <= 0) return;

    const recipe = RECIPES[ind.defaultRecipeId];
    if (!recipe) return;

    // Time in seconds for one recipe run
    const seconds = recipe.productionTime / 1000;
    const runsPerMinute = 60 / seconds;

    // Check outputs
    recipe.outputs.forEach(output => {
      if (output.resourceId === resourceId) {
        prodPerMin += numBuildings * output.amount * runsPerMinute;
      }
    });

    // Check inputs
    recipe.inputs.forEach(input => {
      if (input.resourceId === resourceId) {
        consPerMin += numBuildings * input.amount * runsPerMinute;
      }
    });
  });

  // Basic weather adjustment
  const currentStock = marketInventory[resourceId] || 0;
  const currentPrice = marketPrices[resourceId] || RESOURCES[resourceId]?.baseValue || 10;
  
  // Contracts check: is player actively selling this item?
  const contracts = (marketService as any).contracts || [];
  const activeSellContracts = contracts.filter((c: any) => c.resourceId === resourceId && c.status === 'active' && c.type === 'sell');
  const importStatus = 'None';
  const exportStatus = activeSellContracts.length > 0 ? 'Exporting Contracts' : 'None';

  return {
    stock: Math.floor(currentStock),
    prodPerMin: Math.round(prodPerMin),
    consPerMin: Math.round(consPerMin),
    marketPrice: Math.round(currentPrice),
    tradePriceBuy: Math.round(currentPrice * 1.1),
    tradePriceSell: Math.round(currentPrice * 0.9),
    avgDemand: Math.round(consPerMin * 1.2),
    avgSupply: Math.round(prodPerMin),
    importStatus,
    exportStatus
  };
};

// Computes building statistics
export const computeBuildingStats = (grid: Grid, bType: BuildingType) => {
  let totalBuilt = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x].buildingType === bType) {
        totalBuilt++;
      }
    }
  }

  const bConfig = BUILDINGS[bType];
  const indConfig = INDUSTRIES[bType];

  return {
    totalBuilt,
    efficiency: totalBuilt > 0 ? '95%' : 'N/A', // weather/happiness dynamic modifier mock
    maintenanceCost: totalBuilt * (Math.floor(bConfig.cost * 0.05) || 1),
    workforceRequired: totalBuilt * (bConfig.workersReq || 0),
    storageCapacity: totalBuilt * (indConfig?.maxStorage || 0)
  };
};

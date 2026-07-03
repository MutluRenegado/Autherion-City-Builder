/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LibraryEntry, LibraryAction, LibraryActionType } from './libraryTypes';
import { eventBus } from '../../../engine/events/EventBus';

export const ACTIONS: Record<LibraryActionType, LibraryAction> = {
  trade: { id: 'trade', label: 'Trade', icon: '⚖️', tooltip: 'Open Trade Center to import or export this item', className: 'bg-emerald-900/50 text-emerald-200 border-emerald-700 hover:bg-emerald-800/80 hover:border-emerald-500' },
  buy: { id: 'buy', label: 'Buy', icon: '🛒', tooltip: 'Purchase this resource at the Global Market', className: 'bg-cyan-900/50 text-cyan-200 border-cyan-700 hover:bg-cyan-800/80 hover:border-cyan-500' },
  sell: { id: 'sell', label: 'Sell', icon: '💰', tooltip: 'Sell your inventory of this resource at the Market', className: 'bg-rose-900/50 text-rose-200 border-rose-700 hover:bg-rose-800/80 hover:border-rose-500' },
  build: { id: 'build', label: 'Build', icon: '🏗️', tooltip: 'Activate construction tool for this building', className: 'bg-amber-900/50 text-amber-200 border-amber-700 hover:bg-amber-800/80 hover:border-amber-500' },
  locate: { id: 'locate', label: 'Locate', icon: '🔍', tooltip: 'Center the camera on an existing instance', className: 'bg-indigo-900/50 text-indigo-200 border-indigo-700 hover:bg-indigo-800/80 hover:border-indigo-500' },
  research: { id: 'research', label: 'Research', icon: '🔬', tooltip: 'Research this technology now', className: 'bg-purple-900/50 text-purple-200 border-purple-700 hover:bg-purple-800/80 hover:border-purple-500' },
  recruit: { id: 'recruit', label: 'Recruit', icon: '👤', tooltip: 'Hire this civilian unit to join your colony', className: 'bg-slate-800 text-slate-200 border-slate-650 hover:bg-slate-700 hover:border-slate-500' },
  train: { id: 'train', label: 'Train', icon: '⚔️', tooltip: 'Train this squad for military defense', className: 'bg-red-950/60 text-red-200 border-red-800 hover:bg-red-900/80 hover:border-red-600' },
  upgrade: { id: 'upgrade', label: 'Upgrade', icon: '⭐', tooltip: 'Upgrade this structure to next level', className: 'bg-yellow-950/60 text-yellow-200 border-yellow-800 hover:bg-yellow-900/80 hover:border-yellow-600' },
  inspect: { id: 'inspect', label: 'Inspect Operations', icon: '🔎', tooltip: 'View operation details', className: 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700' },
  open_production: { id: 'open_production', label: 'Production Flow', icon: '🔗', tooltip: 'View inputs and outputs flow', className: 'bg-teal-900/40 text-teal-300 border-teal-800 hover:bg-teal-800/60 hover:border-teal-500' },
  open_timeline: { id: 'open_timeline', label: 'Chronicle Book', icon: '📜', tooltip: 'View timeline events', className: 'bg-sky-900/40 text-sky-300 border-sky-800 hover:bg-sky-800/60 hover:border-sky-500' }
};

export const getEntryActions = (entry: LibraryEntry): LibraryActionType[] => {
  const actions: LibraryActionType[] = [];
  
  if (entry.type === 'resource') {
    const id = entry.id.toLowerCase();
    
    // We map resource trades
    const isTradable = ['electricity', 'water', 'materials', 'tech', 'wood', 'stone', 'ironore', 'coal', 'irontools', 'handtools', 'steel', 'furniture', 'weapons', 'grain', 'flour', 'bread'].includes(id);
    if (isTradable) {
      actions.push('trade');
    }
    
    const isMarketable = ['wood', 'stone', 'coal', 'ironore', 'water', 'firewood', 'grain', 'fish', 'meat', 'bread', 'flour', 'irontools', 'handtools', 'steel', 'furniture', 'weapons'].includes(id);
    if (isMarketable) {
      actions.push('buy');
      actions.push('sell');
    }
    
    actions.push('open_production');
  } else if (entry.type === 'building') {
    actions.push('build');
    actions.push('locate');
    
    const id = entry.id.toLowerCase();
    const isProducer = ['lumbercamp', 'mine', 'farm', 'waterpump', 'blacksmith', 'workshop', 'mill', 'bakery'].includes(id);
    if (isProducer) {
      actions.push('trade');
    }
  } else if (entry.type === 'tech') {
    actions.push('research');
  } else if (entry.type === 'unit') {
    if (entry.category.toLowerCase().includes('military') || entry.category.toLowerCase().includes('air')) {
      actions.push('train');
    } else {
      actions.push('recruit');
    }
    actions.push('locate');
  } else if (entry.type === 'chronicle') {
    actions.push('open_timeline');
  }
  
  return actions;
};

export const isActionEnabled = (
  actionId: LibraryActionType,
  entry: LibraryEntry,
  gameState: {
    progression: any;
    marketState: any;
    researchState: any;
    prestigeState: any;
    coins: number;
    unlockedItems: string[];
    grid: any[][];
  }
): { enabled: boolean; reason?: string } => {
  const { progression, researchState, coins, grid } = gameState;
  
  switch (actionId) {
    case 'build': {
      // Check level requirements from progress config or building cost
      const unlocks = progression.unlockedBuildings || [];
      const isUnlocked = unlocks.includes(entry.id);
      if (!isUnlocked) {
        return { enabled: false, reason: 'LOCKED: Elevate your colony level first.' };
      }
      // Check cost
      const cost = entry.details?.cost || 0;
      if (coins < cost) {
        return { enabled: false, reason: `INSUFFICIENT FUNDS: Requires $${cost}.` };
      }
      return { enabled: true };
    }
    
    case 'locate': {
      // Verify if at least one instance exists on the grid
      if (entry.type === 'building') {
        let count = 0;
        const bType = entry.id.replace('building_', '');
        for (let y = 0; y < grid.length; y++) {
          for (let x = 0; x < grid[y].length; x++) {
            if (grid[y][x].buildingType === bType) {
              count++;
            }
          }
        }
        if (count === 0) {
          return { enabled: false, reason: 'None constructed in this city.' };
        }
      }
      return { enabled: true };
    }
    
    case 'research': {
      const cleanId = entry.id.replace('tech_', '');
      const tech = researchState.techTree[cleanId];
      if (!tech) return { enabled: false, reason: 'Technology not found.' };
      if (tech.unlocked) return { enabled: false, reason: 'Researched.' };
      
      // Check research points
      if (researchState.researchPoints < tech.cost) {
        return { enabled: false, reason: `Requires ${tech.cost} Research Points (Have: ${Math.floor(researchState.researchPoints)}).` };
      }
      
      // Check dependencies
      const deps = tech.dependencies || [];
      const canUnlock = deps.every((depId: string) => researchState.techTree[depId]?.unlocked);
      if (!canUnlock) {
        return { enabled: false, reason: 'Prerequisites not yet unlocked.' };
      }
      
      return { enabled: true };
    }
    
    case 'buy': {
      // Check if player has enough money to buy at least 1 unit
      const buyPrice = entry.details?.baseValue * 1.1 || 10;
      if (coins < buyPrice) {
        return { enabled: false, reason: `Insufficient coins (Cost: $${Math.floor(buyPrice)})` };
      }
      return { enabled: true };
    }

    case 'sell': {
      // Check if player has at least 1 unit in stock
      const stock = entry.details?.inventory || 0;
      if (stock <= 0) {
        return { enabled: false, reason: 'No items in stock to sell.' };
      }
      return { enabled: true };
    }
    
    case 'train':
    case 'recruit': {
      const cost = entry.details?.cost || {};
      const goldCost = cost.Coins || 0;
      if (coins < goldCost) {
        return { enabled: false, reason: `Requires $${goldCost}.` };
      }
      
      // If there are other costs (like wood, tools)
      for (const [resId, amt] of Object.entries(cost)) {
        if (resId === 'Coins') continue;
        const currentStock = gameState.marketState.inventory[resId] || 0;
        if (currentStock < (amt as number)) {
          return { enabled: false, reason: `Requires ${amt} ${resId} (Have: ${currentStock}).` };
        }
      }
      
      return { enabled: true };
    }

    default:
      return { enabled: true };
  }
};

export const executeAction = (actionId: LibraryActionType, entry: LibraryEntry, onCloseModal: () => void) => {
  // Emit event to be intercepted in App.tsx or UIOverlay
  switch (actionId) {
    case 'build':
      eventBus.emit('SELECT_TOOL', { buildingType: entry.id });
      onCloseModal();
      break;
    case 'locate':
      eventBus.emit('LOCATE_MAP_OBJECT', { type: entry.type, id: entry.id });
      onCloseModal();
      break;
    case 'buy':
      eventBus.emit('OPEN_MARKET', { resourceId: entry.id, mode: 'buy' });
      onCloseModal();
      break;
    case 'sell':
      eventBus.emit('OPEN_MARKET', { resourceId: entry.id, mode: 'sell' });
      onCloseModal();
      break;
    case 'trade':
      // Map commodity names: electricity, water, materials, tech, or resource id
      let tradeId = entry.id;
      if (entry.type === 'building') {
        // If building, trade its main output
        if (entry.id === 'WaterPump') tradeId = 'water';
        else if (entry.id === 'LumberCamp') tradeId = 'materials';
        else if (entry.id === 'Workshop') tradeId = 'materials';
        else if (entry.id === 'Blacksmith') tradeId = 'tech';
        else tradeId = 'materials';
      }
      eventBus.emit('OPEN_TRADE', { resourceId: tradeId });
      onCloseModal();
      break;
    case 'research':
      const cleanTechId = entry.id.replace('tech_', '');
      eventBus.emit('RESEARCH_TECH', { techId: cleanTechId });
      onCloseModal();
      break;
    case 'train':
    case 'recruit':
      eventBus.emit('RECRUIT_UNIT', { unitId: entry.id, cost: entry.details?.cost });
      // Keep library open so they can recruit multiple or read. Let's not close. Wait!
      // Requirement: "Recruit -> Opens recruitment interface. Close library."
      // If we don't have a dedicated recruitment modal, we just trigger the RECRUIT_UNIT logic and show a toast! Let's not close or close based on preference. Let's do close!
      onCloseModal();
      break;
    case 'open_production':
      // Detail panel tab switching handles this.
      break;
    case 'open_timeline':
      // Swaps tab to Chronicles.
      break;
    default:
      break;
  }
};

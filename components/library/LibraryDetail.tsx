/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { LibraryEntry, DiscoveryState } from './data/libraryTypes';
import { ACTIONS, getEntryActions, isActionEnabled, executeAction } from './data/actionRegistry';
import { ArrowLeft, Star, StarOff, Info, Layers, RefreshCw, HelpCircle, ArrowRight } from 'lucide-react';
import { libraryService } from '../../services/libraryService';
import { marketService } from '../../services/market';
import { researchService } from '../../services/research';
import { prestigeService } from '../../services/prestige';
import { progressionService } from '../../services/progression';
import { computeRealTimeEconomicStats, computeBuildingStats, fetchEntryDetails } from './libraryEngine';
import { BuildingType } from '../../types';

interface LibraryDetailProps {
  entry: LibraryEntry;
  onBack: () => void;
  onNavigateToEntryId: (id: string) => void;
  onClose: () => void;
  grid: any[][];
  coins: number;
}

export const LibraryDetail: React.FC<LibraryDetailProps> = ({
  entry,
  onBack,
  onNavigateToEntryId,
  onClose,
  grid,
  coins
}) => {
  const [details, setDetails] = useState<Record<string, any> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'stats' | 'production' | 'history'>('info');
  const [isFav, setIsFav] = useState(libraryService.isFavorite(entry.id));

  // Retrieve current game states
  const progression = progressionService.getState();
  const marketState = marketService.getState();
  const researchState = researchService.getState();
  const prestigeState = prestigeService.getState();

  // Re-run whenever the entry changes
  useEffect(() => {
    setIsLoading(true);
    fetchEntryDetails(entry.id)
      .then(data => {
        setDetails(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('[LibraryDetail] Failed to load details:', err);
        setIsLoading(false);
      });

    setIsFav(libraryService.isFavorite(entry.id));
    setActiveTab('info');
    libraryService.addToRecentlyViewed(entry.id);
  }, [entry.id]);

  const handleFavoriteToggle = () => {
    const state = libraryService.toggleFavorite(entry.id);
    setIsFav(state);
  };

  const discState = libraryService.getState().discovered[entry.id] || 'discovered';
  const isLocked = discState === 'hidden'; // If it is hidden, we shouldn't open details anyway, but just in case.

  // Gather action buttons
  const availableActions = getEntryActions(entry);
  const gameState = {
    progression,
    marketState,
    researchState,
    prestigeState,
    coins,
    unlockedItems: progression.unlockedBuildings || [],
    grid
  };

  // 1. Economic statistics calculation (Dynamic)
  const isResource = entry.type === 'resource';
  const econStats = isResource ? computeRealTimeEconomicStats(grid, entry.id.replace('resource_', ''), marketState.prices, marketState.inventory) : null;

  // 2. Building statistics calculation (Dynamic)
  const isBuilding = entry.type === 'building';
  const buildStats = isBuilding ? computeBuildingStats(grid, entry.id.replace('building_', '') as BuildingType) : null;

  // Render dynamic production chain flowchart
  const renderProductionChain = () => {
    if (!isResource) return null;
    const resId = entry.id.replace('resource_', '');

    // Define simple chain maps for visualization
    const chains: Record<string, string[]> = {
      Grain: ['Farm', 'Grain', 'Mill', 'Flour', 'Bakery', 'Bread'],
      Flour: ['Farm', 'Grain', 'Mill', 'Flour', 'Bakery', 'Bread'],
      Bread: ['Farm', 'Grain', 'Mill', 'Flour', 'Bakery', 'Bread'],
      Wood: ['LumberCamp', 'Wood', 'Workshop', 'HandTools'],
      HandTools: ['LumberCamp', 'Wood', 'Workshop', 'HandTools'],
      IronOre: ['Mine', 'IronOre', 'Blacksmith', 'IronTools'],
      IronTools: ['Mine', 'IronOre', 'Blacksmith', 'IronTools']
    };

    const activeChain = chains[resId];
    if (!activeChain) {
      return (
        <div className="flex flex-col items-center justify-center p-8 border border-slate-800 rounded-xl bg-slate-950/20 text-slate-500 italic">
          No complex production chain mapped for this basic element.
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Interactive Production Flow</h4>
        <div className="flex flex-wrap items-center gap-3 p-4 bg-slate-950/40 rounded-xl border border-slate-800/80 overflow-x-auto no-scrollbar">
          {activeChain.map((nodeId, idx) => {
            const isResNode = idx % 2 !== 0;
            const fullId = isResNode ? `resource_${nodeId}` : `building_${nodeId}`;
            const label = nodeId;
            const emoji = isResNode ? '📦' : '🏗️';
            
            return (
              <React.Fragment key={idx}>
                {idx > 0 && <ArrowRight className="w-4 h-4 text-slate-600 flex-shrink-0" />}
                <button
                  onClick={() => {
                    const nodeState = libraryService.getState().discovered[fullId];
                    if (nodeState && nodeState !== 'hidden') {
                      onNavigateToEntryId(fullId);
                    }
                  }}
                  className={`px-3 py-2 rounded-lg border font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0 ${
                    nodeId === resId
                      ? 'bg-cyan-900/40 text-cyan-200 border-cyan-500/50 shadow-md ring-1 ring-cyan-500/20'
                      : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  };

  // Render related links cross references
  const renderRelatedLinks = () => {
    if (!entry.relatedIds || entry.relatedIds.length === 0) return null;

    // Filter discovered related entries
    const discoveredRelated = entry.relatedIds.map(id => {
      const match = libraryService.getState().discovered[id];
      if (match && match !== 'hidden') {
        // Find name and type
        if (id.startsWith('building_')) {
          const type = id.replace('building_', '');
          return { id, name: type.replace(/([A-Z])/g, ' $1').trim(), icon: '🏗️' };
        } else if (id.startsWith('resource_')) {
          const type = id.replace('resource_', '');
          return { id, name: type, icon: '📦' };
        } else if (id.startsWith('tech_')) {
          const type = id.replace('tech_', '');
          return { id, name: type.charAt(0).toUpperCase() + type.slice(1), icon: '🔬' };
        } else {
          // Check static entries
          const staticEntry = libraryService.getState().discovered[id];
          return staticEntry ? { id, name: id.replace(/_/g, ' ').toUpperCase(), icon: '📖' } : null;
        }
      }
      return null;
    }).filter(x => x !== null) as { id: string, name: string, icon: string }[];

    if (discoveredRelated.length === 0) return null;

    return (
      <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-800/80">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Related Encyclopedia Entries</span>
        <div className="flex flex-wrap gap-2">
          {discoveredRelated.map(rel => (
            <button
              key={rel.id}
              onClick={() => onNavigateToEntryId(rel.id)}
              className="bg-[#0b101f] hover:bg-[#111931] border border-slate-800/85 hover:border-slate-700/80 text-slate-300 text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>{rel.icon}</span>
              <span>{rel.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0f1d]/30 rounded-2xl border border-slate-800/50 p-6 overflow-y-auto relative animate-in slide-in-from-right-10 duration-350">
      {/* Detail Header & Action Row */}
      <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-slate-800/80">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-850 hover:bg-slate-800/80 text-slate-350 text-xs font-bold rounded-lg cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        <button
          onClick={handleFavoriteToggle}
          className={`p-1.5 rounded-lg border cursor-pointer transition-all ${
            isFav 
              ? 'bg-amber-950/40 text-amber-400 border-amber-500/50 shadow-md' 
              : 'bg-slate-900 text-slate-450 border-slate-800/80 hover:text-slate-200'
          }`}
          title={isFav ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          {isFav ? <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" /> : <StarOff className="w-4 h-4" />}
        </button>
      </div>

      {/* Main Content Details */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <div className="text-4xl bg-slate-950/50 border border-slate-800/60 p-4.5 rounded-2xl shadow-inner shrink-0">
            {entry.icon}
          </div>
          <div className="flex flex-col justify-center gap-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 leading-none">
              {entry.category} • Era {entry.era}
            </span>
            <h2 className="text-2xl font-black text-white mt-1.5 leading-none">{entry.name}</h2>
            <p className="text-xs text-slate-400 mt-2 font-medium">{entry.description}</p>
          </div>
        </div>

        {/* Info Tabs */}
        <div className="flex border-b border-slate-800/60 text-xs font-bold gap-1 mt-2">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 border-b-2 cursor-pointer transition-all ${activeTab === 'info' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-350'}`}
          >
            Encyclopedia
          </button>
          {details && (
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 border-b-2 cursor-pointer transition-all ${activeTab === 'stats' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-350'}`}
            >
              Dynamic Data
            </button>
          )}
          {isResource && (
            <button
              onClick={() => setActiveTab('production')}
              className={`px-4 py-2 border-b-2 cursor-pointer transition-all ${activeTab === 'production' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-350'}`}
            >
              Production Chain
            </button>
          )}
        </div>

        {/* Tab Content rendering */}
        <div className="flex-1">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500 italic">
              <RefreshCw className="w-6 h-6 mb-2 animate-spin text-cyan-500" />
              Lazy loading wiki records...
            </div>
          ) : (
            <>
              {activeTab === 'info' && (
                <div className="space-y-4 text-slate-300 leading-relaxed text-sm max-w-none">
                  {/* Detailed Description content */}
                  {entry.details?.content && (
                    <div className="whitespace-pre-line text-slate-300 bg-slate-950/20 p-4 rounded-xl border border-slate-850/60">
                      {entry.details.content}
                    </div>
                  )}

                  {/* Leader details */}
                  {entry.type === 'leader' && (
                    <div className="space-y-3 bg-[#0c1220]/60 p-4 rounded-xl border border-slate-800">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <span className="text-slate-550 font-bold uppercase tracking-wider">Personality:</span>
                        <span className="text-slate-200 font-extrabold">{entry.details?.personality}</span>
                        <span className="text-slate-550 font-bold uppercase tracking-wider">Leadership Buffs:</span>
                        <span className="text-slate-200 font-extrabold">{entry.details?.bonuses}</span>
                      </div>
                      <div className="p-3 bg-slate-900/60 rounded border border-slate-850/80 text-xs leading-relaxed text-slate-300">
                        <span className="font-extrabold text-cyan-400 block mb-1">⭐ Bio:</span>
                        {entry.details?.bio}
                      </div>
                    </div>
                  )}

                  {/* Civilization details */}
                  {entry.type === 'civilization' && (
                    <div className="space-y-3 bg-[#0c1220]/60 p-4 rounded-xl border border-slate-800">
                      <div className="text-xs space-y-1">
                        <span className="text-slate-550 font-bold uppercase tracking-wider block">History:</span>
                        <p className="text-slate-200 text-[11px] leading-relaxed">{entry.details?.history}</p>
                      </div>
                      <div className="p-3 bg-slate-900/60 rounded border border-slate-850/80 text-xs">
                        <span className="font-extrabold text-cyan-400 block mb-1.5">🎖️ Faction Bonuses:</span>
                        <ul className="list-disc pl-4 space-y-1">
                          {entry.details?.bonuses?.map((b: any, idx: number) => (
                            <li key={idx}>
                              <span className="font-bold text-slate-200">{b.name}</span>: {b.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Guides, Units detail summaries */}
                  {entry.type === 'unit' && (
                    <div className="space-y-3 bg-[#0c1220]/60 p-4 rounded-xl border border-slate-800 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <span className="text-slate-550 font-bold uppercase">Upkeep Cost:</span>
                        <span className="text-slate-200 font-bold">1 coin/day</span>
                        <span className="text-slate-550 font-bold uppercase">Strengths:</span>
                        <span className="text-emerald-400 font-bold">{entry.details?.strengths}</span>
                        <span className="text-slate-550 font-bold uppercase">Weaknesses:</span>
                        <span className="text-rose-450 font-bold">{entry.details?.weaknesses}</span>
                      </div>
                    </div>
                  )}

                  {/* Fallback description */}
                  {!entry.details?.content && entry.type === 'building' && (
                    <p className="text-slate-350 italic">
                      This building type forms the core of your sky colony. See the dynamic data tab for production rates, active workforce, and upgrade options.
                    </p>
                  )}
                  
                  {renderRelatedLinks()}
                </div>
              )}

              {activeTab === 'stats' && details && (
                <div className="space-y-4">
                  {/* Building stats table */}
                  {isBuilding && buildStats && (
                    <div className="bg-slate-950/30 rounded-xl border border-slate-800/80 overflow-hidden shadow-inner p-4">
                      <h4 className="text-xs font-extrabold text-slate-450 uppercase tracking-widest mb-3">Live Operations Stats</h4>
                      <table className="w-full text-left text-xs border-collapse">
                        <tbody>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Total Constructed</td><td className="py-2.5 font-bold text-white text-right">{buildStats.totalBuilt}</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Base Cost</td><td className="py-2.5 font-bold text-amber-400 text-right">${details.cost}</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Active Workforce</td><td className="py-2.5 font-bold text-cyan-400 text-right">{buildStats.workforceRequired} / {details.workersReq * buildStats.totalBuilt} workers</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Maintenance Cost</td><td className="py-2.5 font-bold text-rose-400 text-right">${buildStats.maintenanceCost}/day</td></tr>
                          {details.housingCap > 0 && <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Housing Capacity</td><td className="py-2.5 font-bold text-emerald-400 text-right">{details.housingCap * buildStats.totalBuilt} residents</td></tr>}
                          {details.storageCap > 0 && <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Storage Capacity</td><td className="py-2.5 font-bold text-indigo-400 text-right">{buildStats.storageCapacity} units</td></tr>}
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Upgrade Path</td><td className="py-2.5 font-bold text-slate-200 text-right">{details.upgradePath}</td></tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Resource stats table */}
                  {isResource && econStats && (
                    <div className="bg-slate-950/30 rounded-xl border border-slate-800/80 overflow-hidden shadow-inner p-4">
                      <h4 className="text-xs font-extrabold text-slate-450 uppercase tracking-widest mb-3">Live Resource Ledger</h4>
                      <table className="w-full text-left text-xs border-collapse">
                        <tbody>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Current Stock</td><td className="py-2.5 font-black text-white text-right">{econStats.stock} units</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Production Rate</td><td className="py-2.5 font-bold text-emerald-400 text-right">+{econStats.prodPerMin} / minute</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Consumption Rate</td><td className="py-2.5 font-bold text-rose-400 text-right">-{econStats.consPerMin} / minute</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Market Price</td><td className="py-2.5 font-bold text-yellow-400 text-right">${econStats.marketPrice}</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Export Status</td><td className="py-2.5 font-bold text-cyan-400 text-right">{econStats.exportStatus}</td></tr>
                          <tr className="border-b border-slate-900"><td className="py-2.5 text-slate-450 font-bold">Trade Weight</td><td className="py-2.5 font-bold text-indigo-400 text-right">{details.weight} slots</td></tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Achievement stats */}
                  {entry.type === 'achievement' && (
                    <div className="bg-[#0b101f]/60 p-4 rounded-xl border border-slate-800 text-xs space-y-3">
                      <span className="font-extrabold uppercase text-slate-400">Achievement Ledger</span>
                      <div className="grid grid-cols-2 gap-y-2.5 gap-x-2">
                        <span className="text-slate-550 font-bold uppercase">Requirements:</span>
                        <span className="text-slate-200 font-bold">{entry.details?.requirements}</span>
                        <span className="text-slate-550 font-bold uppercase">Reward:</span>
                        <span className="text-yellow-400 font-bold">{entry.details?.reward}</span>
                        <span className="text-slate-550 font-bold uppercase">Target Value:</span>
                        <span className="text-cyan-400 font-bold">{entry.details?.targetValue}</span>
                        {(() => {
                          const key = entry.details?.progressKey;
                          let currentVal = 0;
                          if (key === 'buildingsBuilt') {
                            currentVal = progressionService.getState().statistics.buildingsBuilt;
                          } else if (key === 'moneyEarned') {
                            currentVal = progressionService.getState().statistics.moneyEarned;
                          } else if (key === 'techsResearched') {
                            currentVal = Object.values(researchService.getState().techTree).filter(t => t.unlocked).length;
                          } else if (key === 'level') {
                            currentVal = progressionService.getState().level;
                          } else if (key === 'population') {
                            currentVal = (window as any).population || 180;
                          }
                          const target = entry.details?.targetValue || 1;
                          const pct = Math.min(100, Math.round((currentVal / target) * 100)) || 0;
                          const isUnlocked = prestigeService.getState().achievements.includes(entry.id);
                          return (
                            <>
                              <span className="text-slate-550 font-bold uppercase">Current Progress:</span>
                              <span className="text-white font-bold">{isUnlocked ? 'Unlocked' : `${currentVal} / ${target} (${pct}%)`}</span>
                              <div className="col-span-2 mt-2">
                                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                                  <div
                                    className={`h-full transition-all duration-500 bg-gradient-to-r ${isUnlocked ? 'from-emerald-500 to-teal-500' : 'from-cyan-500 to-blue-500'}`}
                                    style={{ width: `${isUnlocked ? 100 : pct}%` }}
                                  ></div>
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  )}

                  {/* Technology stats */}
                  {entry.type === 'tech' && (
                    <div className="bg-[#0b101f]/60 p-4 rounded-xl border border-slate-800 text-xs space-y-3">
                      <span className="font-extrabold uppercase text-slate-400">Research Progress</span>
                      {(() => {
                        const tech = researchState.techTree[entry.id.replace('tech_', '')];
                        const isUnlocked = tech?.unlocked;
                        return (
                          <div className="space-y-2">
                            <div className="flex justify-between font-bold">
                              <span>Status:</span>
                              <span className={isUnlocked ? 'text-emerald-400' : 'text-amber-400'}>{isUnlocked ? 'Completed' : 'Available'}</span>
                            </div>
                            <div className="flex justify-between font-bold">
                              <span>Research Cost:</span>
                              <span className="text-purple-400">{tech?.cost} RP</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'production' && isResource && renderProductionChain()}
            </>
          )}
        </div>
      </div>

      {/* Detail Footer - Actions Grid */}
      {availableActions.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-800/80">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Context Actions</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {availableActions.map(actionId => {
              const action = ACTIONS[actionId];
              const checkResult = isActionEnabled(actionId, entry, gameState);
              const isEnabled = checkResult.enabled;

              return (
                <div key={actionId} className="flex flex-col relative group">
                  <button
                    disabled={!isEnabled}
                    onClick={() => executeAction(actionId, entry, onClose)}
                    className={`
                      w-full py-2.5 px-3 rounded-lg border font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer select-none
                      ${isEnabled 
                        ? action.className || 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800' 
                        : 'bg-slate-950/40 text-slate-650 border-slate-900 opacity-40 cursor-not-allowed'
                      }
                    `}
                  >
                    <span>{action.icon}</span>
                    <span>{action.label}</span>
                  </button>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 hidden group-hover:block bg-slate-950 text-[10px] text-slate-300 p-2 rounded-lg border border-slate-800 z-30 font-medium text-center shadow-xl">
                    {isEnabled ? action.tooltip : checkResult.reason}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

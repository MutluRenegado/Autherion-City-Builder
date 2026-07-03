/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, History, Star, Clock } from 'lucide-react';

interface LibrarySearchProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedEra: string;
  onEraChange: (era: string) => void;
  selectedUnlockStatus: 'all' | 'unlocked' | 'locked';
  onUnlockStatusChange: (status: 'all' | 'unlocked' | 'locked') => void;
  sortBy: 'alpha-asc' | 'alpha-desc' | 'era-asc' | 'era-desc';
  onSortByChange: (sort: 'alpha-asc' | 'alpha-desc' | 'era-asc' | 'era-desc') => void;
  showFavoritesOnly: boolean;
  onShowFavoritesOnlyChange: (fav: boolean) => void;
  showRecentOnly: boolean;
  onShowRecentOnlyChange: (rec: boolean) => void;
  searchHistory: string[];
  onClearHistory?: () => void;
}

export const LibrarySearch: React.FC<LibrarySearchProps> = ({
  searchQuery,
  onSearchChange,
  selectedEra,
  onEraChange,
  selectedUnlockStatus,
  onUnlockStatusChange,
  sortBy,
  onSortByChange,
  showFavoritesOnly,
  onShowFavoritesOnlyChange,
  showRecentOnly,
  onShowRecentOnlyChange,
  searchHistory
}) => {
  return (
    <div className="bg-[#0a0f1d]/75 border border-slate-800/80 p-4 rounded-xl flex flex-col gap-3 shadow-inner">
      {/* Search Input */}
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-slate-400">
          <Search className="w-5 h-5" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search world, buildings, resources, or guides..."
          className="w-full bg-[#0d1527] border border-slate-700/60 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 transition-all font-medium text-sm"
        />
      </div>

      {/* Search History Chips */}
      {searchHistory.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
            <History className="w-3 h-3" /> Recent:
          </span>
          {searchHistory.map((query, idx) => (
            <button
              key={idx}
              onClick={() => onSearchChange(query)}
              className="bg-[#11192e] hover:bg-[#182544] text-slate-350 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-800 transition-colors flex-shrink-0 cursor-pointer"
            >
              {query}
            </button>
          ))}
        </div>
      )}

      {/* Grid Filters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        {/* Era Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Era</label>
          <select
            value={selectedEra}
            onChange={(e) => onEraChange(e.target.value)}
            className="bg-[#0d1527] border border-slate-700/60 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500 font-bold"
          >
            <option value="all">All Eras</option>
            <option value="1">Era 1 (Pioneer)</option>
            <option value="2">Era 2 (Village)</option>
            <option value="3">Era 3 (Town)</option>
            <option value="4">Era 4 (City)</option>
          </select>
        </div>

        {/* Unlock Status Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Discovery</label>
          <select
            value={selectedUnlockStatus}
            onChange={(e) => onUnlockStatusChange(e.target.value as any)}
            className="bg-[#0d1527] border border-slate-700/60 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500 font-bold"
          >
            <option value="all">All Entries</option>
            <option value="unlocked">Discovered / Researched</option>
            <option value="locked">Undiscovered (???)</option>
          </select>
        </div>

        {/* Sort dropdown */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as any)}
            className="bg-[#0d1527] border border-slate-700/60 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500 font-bold"
          >
            <option value="alpha-asc">Alphabetical (A - Z)</option>
            <option value="alpha-desc">Alphabetical (Z - A)</option>
            <option value="era-asc">Era (Lowest First)</option>
            <option value="era-desc">Era (Highest First)</option>
          </select>
        </div>

        {/* Favorites & Recent Toggles */}
        <div className="flex items-end justify-between gap-2">
          <button
            onClick={() => onShowFavoritesOnlyChange(!showFavoritesOnly)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg border font-bold transition-all cursor-pointer ${
              showFavoritesOnly
                ? 'bg-amber-950/40 text-amber-300 border-amber-500/50 shadow-md'
                : 'bg-[#0d1527] text-slate-450 border-slate-700/60 hover:text-slate-200'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-amber-400 stroke-amber-400' : ''}`} />
            <span>Favs</span>
          </button>

          <button
            onClick={() => onShowRecentOnlyChange(!showRecentOnly)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg border font-bold transition-all cursor-pointer ${
              showRecentOnly
                ? 'bg-cyan-950/40 text-cyan-300 border-cyan-500/50 shadow-md'
                : 'bg-[#0d1527] text-slate-450 border-slate-700/60 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Recent</span>
          </button>
        </div>
      </div>
    </div>
  );
};

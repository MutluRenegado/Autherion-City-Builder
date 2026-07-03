/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LibraryEntry, DiscoveryState } from './data/libraryTypes';
import { Lock, HelpCircle } from 'lucide-react';
import { libraryService } from '../../services/libraryService';

interface LibraryGridProps {
  entries: LibraryEntry[];
  selectedEntryId: string | null;
  onSelectEntry: (entry: LibraryEntry) => void;
  discoveredState: Record<string, DiscoveryState>;
  keyboardSelectedIndex: number;
}

export const LibraryGrid: React.FC<LibraryGridProps> = ({
  entries,
  selectedEntryId,
  onSelectEntry,
  discoveredState,
  keyboardSelectedIndex
}) => {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-950/20 text-slate-550">
        <HelpCircle className="w-12 h-12 mb-3 text-slate-700 animate-pulse" />
        <span className="font-extrabold text-sm uppercase tracking-widest text-slate-400">No Entries Found</span>
        <span className="text-xs mt-1 max-w-xs text-slate-500">
          Try adjusting your search filters or continue playing to discover new mechanics!
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-6">
      {entries.map((entry, index) => {
        const discState = discoveredState[entry.id] || 'hidden';
        const isLocked = discState === 'hidden';
        const isResearched = discState === 'researched' || discState === 'mastered';
        const isMastered = discState === 'mastered';
        
        const isSelected = selectedEntryId === entry.id;
        const isKeyboardFocused = keyboardSelectedIndex === index;
        const isNew = libraryService.isNew(entry.id);

        return (
          <button
            key={entry.id}
            onClick={() => onSelectEntry(entry)}
            className={`
              relative p-4 rounded-xl text-left border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between h-[105px]
              ${isSelected
                ? 'bg-cyan-950/30 border-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.15)] z-10'
                : isKeyboardFocused
                  ? 'bg-slate-800/80 border-cyan-500/80 scale-102 shadow-lg z-10'
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-650 hover:bg-slate-850/60'
              }
              ${isLocked ? 'opacity-55' : 'hover:scale-[1.01] hover:shadow-[0_4px_20px_rgba(0,0,0,0.4)]'}
            `}
          >
            {/* Header: Title and Icon */}
            <div className="flex items-start justify-between gap-2.5 w-full">
              <div className="flex flex-col truncate flex-1">
                <span className={`text-[10px] font-extrabold uppercase tracking-widest leading-none ${isLocked ? 'text-slate-500' : 'text-slate-400'}`}>
                  {entry.category}
                </span>
                <span className="font-extrabold text-white text-sm mt-1.5 truncate">
                  {isLocked ? '🔒 Unknown Legend' : entry.name}
                </span>
              </div>
              <div className={`text-2xl flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-slate-950/40 border border-slate-800 ${isLocked ? 'text-slate-600' : ''}`}>
                {isLocked ? '❓' : entry.icon}
              </div>
            </div>

            {/* Footer: Era indicator and Locks */}
            <div className="flex items-center justify-between w-full mt-2 pt-2 border-t border-slate-800/60">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Era {entry.era}
              </span>
              
              <div className="flex items-center gap-1.5">
                {isNew && (
                  <span className="bg-cyan-500 text-cyan-950 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse-glow">
                    New
                  </span>
                )}
                {isMastered && (
                  <span className="bg-yellow-500/20 text-yellow-400 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-yellow-500/30 uppercase tracking-wider">
                    ★ Mastered
                  </span>
                )}
                {isLocked ? (
                  <Lock className="w-3.5 h-3.5 text-slate-600" />
                ) : (
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                    isResearched
                      ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                      : 'bg-slate-950/40 text-slate-400 border border-slate-800'
                  }`}>
                    {discState}
                  </span>
                )}
              </div>
            </div>
            
            {/* Padlock background overlay for locked items */}
            {isLocked && (
              <div className="absolute right-2 bottom-2 opacity-5 pointer-events-none">
                <Lock className="w-16 h-16 text-white" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

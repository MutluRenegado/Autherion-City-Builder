/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ProgressionState, progressionService } from '../../services/progression';
import { storytellerService } from '../../engine/storyteller/StorytellerService';
import { storyContentLoader } from '../../engine/storyteller/StoryContentLoader';
import { engine } from '../../engine/EngineCore';
import { PROGRESSION_CONFIG } from '../../config/progression/progression.config';
import { BUILDINGS } from '../../constants';
import { libraryService } from '../../services/libraryService';
import { marketService } from '../../services/market';
import { researchService } from '../../services/research';
import { prestigeService } from '../../services/prestige';
import { historyService } from '../../services/history';
import { LibrarySearch } from './LibrarySearch';
import { LibraryGrid } from './LibraryGrid';
import { LibraryDetail } from './LibraryDetail';
import { LibraryEntry, LibraryState, DiscoveryState } from './data/libraryTypes';
import { getActiveLibraryEntries } from './libraryEngine';
import { RESOURCES } from '../../config/economy/resources.config';
import { ChevronRight, ArrowLeft } from 'lucide-react';

interface LibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  progression: ProgressionState;
}

export const LibraryModal: React.FC<LibraryModalProps> = ({ isOpen, onClose, progression }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedEntry, setSelectedEntry] = useState<LibraryEntry | null>(null);
  const [navHistory, setNavHistory] = useState<LibraryEntry[]>([]);
  const [libState, setLibState] = useState<LibraryState>(libraryService.getState());
  
  const [audioState, setAudioState] = useState<{ currentTrackId: string | null; isPlaying: boolean }>({
    currentTrackId: null,
    isPlaying: false
  });

  useEffect(() => {
    if (activeTab === 'Official Soundtrack') {
      const unsub = engine.audioEngine.subscribe(setAudioState);
      return unsub;
    }
  }, [activeTab]);
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState('all');
  const [selectedUnlockStatus, setSelectedUnlockStatus] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [sortBy, setSortBy] = useState<'alpha-asc' | 'alpha-desc' | 'era-asc' | 'era-desc'>('alpha-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  // Keyboard navigation
  const [keyboardSelectedIndex, setKeyboardSelectedIndex] = useState<number>(-1);
  const filteredEntriesRef = useRef<LibraryEntry[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    const unsub = libraryService.subscribe(setLibState);
    return () => unsub();
  }, [isOpen]);

  // Handle escape, arrows, and enter keys
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape closes details first, then modal
      if (e.key === 'Escape') {
        e.preventDefault();
        if (selectedEntry) {
          handleBack();
        } else {
          onClose();
        }
        return;
      }

      // If in detail panel, Enter key executes primary action
      if (selectedEntry) {
        if (e.key === 'Enter') {
          // Let's execute the first enabled action
          const availableActions = require('./data/actionRegistry').getEntryActions(selectedEntry);
          const gameState = {
            progression,
            marketState: marketService.getState(),
            researchState: researchService.getState(),
            prestigeState: prestigeService.getState(),
            coins: economyService?.getState()?.coins || 1000,
            unlockedItems: progression.unlockedBuildings || [],
            grid: (window as any).grid || []
          };
          
          for (const actionId of availableActions) {
            const check = require('./data/actionRegistry').isActionEnabled(actionId, selectedEntry, gameState);
            if (check.enabled) {
              e.preventDefault();
              require('./data/actionRegistry').executeAction(actionId, selectedEntry, onClose);
              break;
            }
          }
        }
        return;
      }

      // Grid navigation keys
      const list = filteredEntriesRef.current;
      if (list.length === 0) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setKeyboardSelectedIndex(prev => (prev + 1) % list.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setKeyboardSelectedIndex(prev => (prev - 1 + list.length) % list.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setKeyboardSelectedIndex(prev => {
          const cols = window.innerWidth >= 1024 ? 3 : 2; // Rough column layout guess
          const next = prev + cols;
          return next < list.length ? next : prev;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setKeyboardSelectedIndex(prev => {
          const cols = window.innerWidth >= 1024 ? 3 : 2;
          const next = prev - cols;
          return next >= 0 ? next : prev;
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (keyboardSelectedIndex >= 0 && keyboardSelectedIndex < list.length) {
          handleSelectEntry(list[keyboardSelectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedEntry, keyboardSelectedIndex, onClose]);

  // Reset index when search, filters, or tab changes
  useEffect(() => {
    setKeyboardSelectedIndex(-1);
  }, [activeTab, searchQuery, selectedEra, selectedUnlockStatus, sortBy, showFavoritesOnly, showRecentOnly]);

  if (!isOpen) return null;

  // Retrieve global grid from window or empty array fallback
  const grid = (window as any).grid || [];
  const economyService = (window as any).economyService;
  const coins = economyService?.getState()?.coins || 1000;

  // Tabs definitions
  const tabs = [
    { id: 'Overview', icon: '📖', type: 'overview' },
    { id: 'Progression', icon: '⭐', type: 'progression' },
    { id: 'Eras', icon: '🏛️', type: 'era' },
    { id: 'Chronicles', icon: '📜', type: 'chronicle' },
    { id: 'Buildings', icon: '🏗️', type: 'building' },
    { id: 'Resources', icon: '📦', type: 'resource' },
    { id: 'Technologies', icon: '🔬', type: 'tech' },
    { id: 'Achievements', icon: '🏆', type: 'achievement' },
    { id: 'Units', icon: '💂', type: 'unit' },
    { id: 'Civilizations', icon: '🌐', type: 'civilization' },
    { id: 'Leaders', icon: '👥', type: 'leader' },
    { id: 'Economy', icon: '📈', type: 'economy' },
    { id: 'Diplomacy', icon: '🤝', type: 'diplomacy' },
    { id: 'Combat', icon: '🛡️', type: 'combat' },
    { id: 'Help', icon: '❓', type: 'help' },
    { id: 'Official Soundtrack', icon: '🎵', type: 'soundtrack' }
  ];

  // Fetch and filter encyclopedia data
  const allEntries = getActiveLibraryEntries(grid, progression.level);
  
  // Filter list based on active tab and search criteria
  const getFilteredEntries = (): LibraryEntry[] => {
    let result = allEntries;

    // Filter by Tab Type (guides correspond to overview or specific types)
    const activeTabObj = tabs.find(t => t.id === activeTab);
    if (activeTabObj) {
      if (activeTabObj.type === 'overview') {
        result = result.filter(e => e.type === 'overview' && e.category.includes('Lore'));
      } else if (activeTabObj.type === 'help') {
        result = result.filter(e => e.id === 'help_guide' || e.id === 'beginner_guide');
      } else {
        result = result.filter(e => e.type === activeTabObj.type);
      }
    }

    // Era Filter
    if (selectedEra !== 'all') {
      const eraNum = parseInt(selectedEra);
      result = result.filter(e => e.era === eraNum);
    }

    // Unlock Status
    if (selectedUnlockStatus === 'unlocked') {
      result = result.filter(e => libState.discovered[e.id] !== undefined);
    } else if (selectedUnlockStatus === 'locked') {
      result = result.filter(e => libState.discovered[e.id] === undefined);
    }

    // Favorites
    if (showFavoritesOnly) {
      result = result.filter(e => libState.favorites.includes(e.id));
    }

    // Recently Viewed
    if (showRecentOnly) {
      result = result.filter(e => libState.recentlyViewed.includes(e.id));
    }

    // Fuzzy/Query matching
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(e => {
        const discState = libState.discovered[e.id];
        const name = discState === undefined ? 'Unknown Legend' : e.name;
        return (
          name.toLowerCase().includes(query) ||
          e.category.toLowerCase().includes(query) ||
          e.description.toLowerCase().includes(query)
        );
      });
    }

    // Sort order
    result = [...result].sort((a, b) => {
      if (sortBy === 'alpha-asc') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'alpha-desc') {
        return b.name.localeCompare(a.name);
      } else if (sortBy === 'era-asc') {
        return a.era - b.era;
      } else if (sortBy === 'era-desc') {
        return b.era - a.era;
      }
      return 0;
    });

    filteredEntriesRef.current = result;
    return result;
  };

  const filteredEntries = getFilteredEntries();

  const handleSelectEntry = (entry: LibraryEntry) => {
    const isLocked = libState.discovered[entry.id] === undefined;
    // Don't open details if completely locked/hidden
    if (isLocked) return;

    if (selectedEntry) {
      setNavHistory(prev => [...prev, selectedEntry]);
    }
    setSelectedEntry(entry);
    libraryService.addToRecentlyViewed(entry.id);
  };

  const handleBack = () => {
    if (navHistory.length > 0) {
      const prev = navHistory[navHistory.length - 1];
      setNavHistory(prevHistory => prevHistory.slice(0, -1));
      setSelectedEntry(prev);
    } else {
      setSelectedEntry(null);
    }
  };

  const handleNavigateToEntryId = (id: string) => {
    // Find the entry in the dynamic database
    const target = allEntries.find(e => e.id === id);
    if (target) {
      handleSelectEntry(target);
    }
  };

  // Completion calculation helper
  const renderProgressStats = () => {
    // Buildings
    const totalBuildings = Object.keys(BUILDINGS).length - 1; // exclude bulldoze
    const discoveredBuildings = Object.keys(libState.discovered).filter(k => k.startsWith('building_')).length;

    // Techs
    const totalTechs = Object.keys(researchService.getState().techTree).length;
    const discoveredTechs = Object.keys(libState.discovered).filter(k => k.startsWith('tech_')).length;

    // Resources
    const totalResources = Object.keys(RESOURCES).length;
    const discoveredResources = Object.keys(libState.discovered).filter(k => k.startsWith('resource_')).length;

    // Achievements
    const totalAchievements = 5; // Static definition for now
    const discoveredAchievements = Object.keys(libState.discovered).filter(k => k.startsWith('ach_')).length;

    // Civilizations
    const totalCivs = 4;
    const discoveredCivs = Object.keys(libState.discovered).filter(k => k.startsWith('civ_')).length;

    const statsList = [
      { label: 'Buildings Discovered', val: discoveredBuildings, max: totalBuildings, color: 'from-amber-500 to-yellow-500' },
      { label: 'Technologies Researched', val: discoveredTechs, max: totalTechs, color: 'from-purple-500 to-indigo-500' },
      { label: 'Resources Discovered', val: discoveredResources, max: totalResources, color: 'from-cyan-500 to-blue-500' },
      { label: 'Achievements Unlocked', val: discoveredAchievements, max: totalAchievements, color: 'from-emerald-500 to-teal-500' },
      { label: 'Civilizations Contacted', val: discoveredCivs, max: totalCivs, color: 'from-rose-500 to-pink-500' }
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statsList.map((stat, idx) => {
          const pct = Math.min(100, Math.round((stat.val / stat.max) * 100)) || 0;
          return (
            <div key={idx} className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400">{stat.label}</span>
                <span className="text-white">{stat.val} / {stat.max} ({pct}%)</span>
              </div>
              <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderSoundtrack = () => {
    const catalog = engine.audioEngine.getMusicCatalog();
    const currentTrack = catalog.find(t => t.id === audioState.currentTrackId);

    const handlePlay = (trackId: string) => {
      engine.audioEngine.crossfade(trackId);
    };

    const handleTogglePlayPause = () => {
      if (audioState.isPlaying) {
        engine.audioEngine.pauseMusic();
      } else if (audioState.currentTrackId) {
        engine.audioEngine.resumeMusic();
      } else {
        engine.audioEngine.crossfade('dawn');
      }
    };

    return (
      <div className="flex flex-col gap-6 animate-in fade-in h-full overflow-y-auto pr-1">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-extrabold text-white">Official Soundtrack</h3>
            <p className="text-xs text-slate-400 mt-1">Browse and play the official orchestral themes of Atherion.</p>
          </div>
        </div>

        {/* Now Playing Widget */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-cyan-955/50 border border-cyan-800/40 flex items-center justify-center text-2xl shadow-inner ${audioState.isPlaying ? 'animate-pulse' : ''}`}>
              🎵
            </div>
            <div>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">Now Playing</span>
              <span className="text-base font-black text-white">
                {currentTrack ? currentTrack.title : 'No Track Playing'}
                {currentTrack?.artist && <span className="text-xs text-slate-400 font-normal ml-2">by {currentTrack.artist}</span>}
              </span>
              <span className="text-xs text-slate-500 block mt-0.5">{currentTrack ? currentTrack.description : 'Select a track from the catalog below.'}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleTogglePlayPause}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-extrabold rounded-xl shadow-lg shadow-cyan-900/20 transform transition-all hover:scale-[1.02] active:scale-[0.98] text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
            >
              {audioState.isPlaying ? (
                <>
                  <span>⏸️</span> Pause
                </>
              ) : (
                <>
                  <span>▶️</span> Play
                </>
              )}
            </button>
            <button
              onClick={() => {
                const isEnabled = engine.audioEngine.isMusicEnabled();
                engine.audioEngine.setMusicEnabled(!isEnabled);
              }}
              className={`p-2.5 rounded-xl border transition-all text-xs font-bold cursor-pointer ${
                engine.audioEngine.isMusicEnabled()
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                  : 'bg-rose-955/20 border-rose-900/50 text-rose-400 hover:text-rose-300'
              }`}
            >
              {engine.audioEngine.isMusicEnabled() ? '🔊 Mute' : '🔇 Unmute'}
            </button>
          </div>
        </div>

        {/* Soundtrack Catalog List */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest border-b border-slate-850 pb-1.5 mb-1">Soundtrack Catalog</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pb-8">
            {catalog.map(track => {
              const isThisPlaying = audioState.currentTrackId === track.id && audioState.isPlaying;
              return (
                <div 
                  key={track.id} 
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-all duration-200 ${
                    audioState.currentTrackId === track.id
                      ? 'bg-cyan-955/10 border-cyan-800/40 shadow-md shadow-cyan-955/20'
                      : 'bg-slate-900/30 border-slate-850 hover:bg-slate-850/40 hover:border-slate-800'
                  }`}
                >
                  <div className="flex gap-3">
                    <div className="text-2xl mt-0.5 select-none shrink-0">
                      {track.id === 'military' ? '🛡️' : track.id === 'victory' ? '🏆' : (track.id === 'wonder' || track.id === 'colosseum') ? '🏛️' : '🎵'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-white text-sm tracking-wide">{track.title}</span>
                        {track.artist && <span className="text-[10px] text-slate-400 font-semibold">by {track.artist}</span>}
                        <span className="bg-slate-800 text-slate-400 text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">{track.category}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{track.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-800/50 pt-3 mt-4">
                    <span className="text-[10px] text-slate-500 font-mono">ID: {track.id}</span>
                    <button
                      onClick={() => handlePlay(track.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wide transition-all cursor-pointer ${
                        isThisPlaying
                          ? 'bg-rose-955/20 text-rose-400 border border-rose-900/50 hover:bg-rose-950/40'
                          : 'bg-slate-800 hover:bg-cyan-600 text-slate-200 hover:text-white border border-slate-700 hover:border-cyan-500'
                      }`}
                    >
                      {isThisPlaying ? 'Playing 🔊' : 'Play Theme'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderTimeline = () => {
    const memory = storytellerService.chronicleManager.getMemory();
    const openingSeq = storyContentLoader.getSequence('OPENING_CINEMATIC');
    const firstBldSeq = storyContentLoader.getSequence('FIRST_BUILDING');
    const allSequences = [openingSeq, firstBldSeq].filter(Boolean) as any[];

    // Get chronicle events
    const timelineEvents = allEntries.filter(e => e.type === 'chronicle');

    return (
      <div className="flex flex-col gap-6 animate-in fade-in h-full overflow-y-auto pr-1">
        <div>
          <h3 className="text-lg font-extrabold text-white">Legend Chronicles</h3>
          <p className="text-xs text-slate-400 mt-1">Replay and relive the defining narrative sequences of Atherion.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            {allSequences.map(seq => {
              const isUnlocked = memory.seenDialogues.includes(seq.dialogues[0]?.id) || memory.introductionCompleted;
              return (
                <div key={seq.id} className={`p-4 rounded-xl border flex flex-col ${isUnlocked ? 'bg-slate-800/40 border-cyan-800/50' : 'bg-slate-900 border-slate-850 opacity-40'}`}>
                  <span className="font-bold text-white text-sm">{isUnlocked ? '📖 ' + seq.id.replace(/_/g, ' ') : '🔒 Unknown Legend'}</span>
                  {isUnlocked ? (
                    <>
                      <p className="text-[11px] text-slate-350 italic mt-2 line-clamp-2">"{seq.dialogues[0]?.fallbackText}"</p>
                      <button
                        onClick={() => {
                          onClose();
                          storytellerService.sequenceManager.playSequence(seq);
                        }}
                        className="mt-4 self-start px-3 py-1.5 bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-200 text-[10px] font-bold uppercase tracking-wider rounded border border-cyan-700 transition-colors cursor-pointer"
                      >
                        Replay Memory
                      </button>
                    </>
                  ) : (
                    <p className="text-[11px] text-slate-500 italic mt-3">Play further to unlock this chronicle record.</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-extrabold text-white">Historical Event Timeline</h3>
          <p className="text-xs text-slate-400 mt-1">Chronological record of events that took place in your city.</p>
          
          <div className="relative border-l border-slate-800 pl-6 ml-3 mt-4 space-y-5">
            {timelineEvents.length === 0 ? (
              <div className="text-xs text-slate-500 italic">No events logged yet. Keep building!</div>
            ) : (
              timelineEvents.map((evt, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <span className="absolute -left-[30px] top-0.5 w-4 h-4 rounded-full bg-cyan-500 border-2 border-slate-950 flex items-center justify-center text-[10px]">
                    {evt.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Day {evt.details?.day}</span>
                    <span className="text-sm font-bold text-white">{evt.name}</span>
                    <p className="text-xs text-slate-400 mt-1">{evt.details?.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (selectedEntry) {
      return (
        <LibraryDetail
          entry={selectedEntry}
          onBack={handleBack}
          onNavigateToEntryId={handleNavigateToEntryId}
          onClose={onClose}
          grid={grid}
          coins={coins}
        />
      );
    }

    switch (activeTab) {
      case 'Progression':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in h-full overflow-y-auto pr-1">
            <h3 className="text-xl font-black text-white">Progression & Completion</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/60">
                <span className="text-slate-450 text-[10px] font-extrabold uppercase tracking-widest">Active Era</span>
                <div className="text-3xl text-amber-400 font-black mt-2">Era {progression.era}</div>
                <div className="text-xs text-slate-350 mt-1 font-semibold">{PROGRESSION_CONFIG.ERAS[progression.era]?.name}</div>
              </div>
              <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/60">
                <span className="text-slate-450 text-[10px] font-extrabold uppercase tracking-widest">Colony Level</span>
                <div className="text-3xl text-white font-black mt-2">Level {progression.level}</div>
                <div className="text-xs text-slate-350 mt-1 font-semibold">Max Level: {PROGRESSION_CONFIG.MAX_LEVEL}</div>
              </div>
            </div>

            {/* XP progress bar */}
            <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-700/60 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>{progression.xp.toLocaleString()} XP</span>
                <span>{progressionService.getNextLevelXp().toLocaleString()} XP Required</span>
              </div>
              <div className="h-3.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  style={{ width: `${progressionService.getProgressPercentage()}%` }}
                ></div>
              </div>
              <div className="text-right text-cyan-400 text-[10px] font-bold">
                {progressionService.getProgressPercentage().toFixed(1)}% to Level {progression.level + 1}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest border-b border-slate-800/80 pb-1.5">Discovery Journal Completion</h4>
              {renderProgressStats()}
            </div>
          </div>
        );

      case 'Chronicles':
        return renderTimeline();

      case 'Official Soundtrack':
        return renderSoundtrack();

      default:
        return (
          <div className="flex flex-col gap-4 h-full overflow-hidden">
            {/* Search Header */}
            <LibrarySearch
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedEra={selectedEra}
              onEraChange={setSelectedEra}
              selectedUnlockStatus={selectedUnlockStatus}
              onUnlockStatusChange={setSelectedUnlockStatus}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              showFavoritesOnly={showFavoritesOnly}
              onShowFavoritesOnlyChange={setShowFavoritesOnly}
              showRecentOnly={showRecentOnly}
              onShowRecentOnlyChange={setShowRecentOnly}
              searchHistory={libState.searchHistory}
            />

            {/* Breadcrumb path if in search/tab list */}
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-550 uppercase tracking-wider">
              <span>Library</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
              <span className="text-cyan-400">{activeTab}</span>
              {searchQuery && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
                  <span className="text-slate-400">Search: "{searchQuery}"</span>
                </>
              )}
            </div>

            {/* Grid display */}
            <div className="flex-1 overflow-y-auto pr-1">
              <LibraryGrid
                entries={filteredEntries}
                selectedEntryId={null}
                onSelectEntry={handleSelectEntry}
                discoveredState={libState.discovered}
                keyboardSelectedIndex={keyboardSelectedIndex}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md animate-in fade-in duration-200 pointer-events-auto"
      onClick={onClose}
    >
      <div 
        className="bg-[#0b0f19] w-11/12 h-[88vh] max-w-6xl border border-slate-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Sidebar */}
        <div className="w-60 bg-[#060a12] border-r border-slate-900 flex flex-col p-4">
          <div className="flex items-center gap-3 mb-6 px-2">
            <span className="text-3xl animate-float">📚</span>
            <div>
              <span className="text-lg font-black text-white tracking-wide block">City Codex</span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">AtherionHQ Archive</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-1 overflow-y-auto pr-1 flex-1 no-scrollbar">
            {tabs.map(tab => {
              // Count new unlock notifications per tab type
              let newCount = 0;
              if (tab.type) {
                newCount = allEntries.filter(e => {
                  if (tab.type === 'overview') return e.type === 'overview' && e.category.includes('Lore') && libraryService.isNew(e.id);
                  if (tab.type === 'help') return (e.id === 'help_guide' || e.id === 'beginner_guide') && libraryService.isNew(e.id);
                  return e.type === tab.type && libraryService.isNew(e.id);
                }).length;
              }

              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedEntry(null);
                    setNavHistory([]);
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl font-extrabold text-xs transition-all duration-200 text-left cursor-pointer border ${
                    isActive 
                      ? 'bg-amber-500/20 text-white border-amber-400 shadow-md shadow-amber-500/20' 
                      : 'text-amber-400 hover:bg-slate-900/50 hover:text-white border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-base shrink-0">{tab.icon}</span>
                    <span className="truncate">{tab.id}</span>
                  </div>
                  {newCount > 0 && (
                    <span className="bg-cyan-500 text-cyan-950 text-[9px] font-black px-1.5 py-0.5 rounded-full shrink-0 shadow-inner">
                      {newCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 relative flex flex-col min-w-0 bg-[#090d16]/40">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-slate-900 hover:bg-rose-900/40 text-slate-400 hover:text-rose-400 rounded-full transition-colors font-extrabold z-20 border border-slate-800 hover:border-rose-800/40 cursor-pointer"
          >
            ✕
          </button>
          
          <div className="flex-1 h-full min-h-0 overflow-hidden mt-4">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
export default LibraryModal;

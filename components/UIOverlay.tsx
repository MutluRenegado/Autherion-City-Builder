/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import React, { useState, useEffect, useRef } from 'react';
import { BuildingType, CityStats, AIGoal, NewsItem } from '../types';
import { BUILDINGS, WEATHERS } from '../constants';
import { MarketModal } from './MarketModal';
import { PresenceBar } from './multiplayer/PresenceBar';
import { ProgressionState } from '../services/progression';
import { PROGRESSION_CONFIG } from '../config/progression/progression.config';
import { progressionService } from '../services/progression';
import { eventBus } from '../engine/events/EventBus';
import { soundManager } from '../services/soundManager';
import { DEMO_CONFIG } from '../config/demoConfig';
import { engine } from '../engine/EngineCore';

// Progression UI Imports
import { NotificationStack } from './progression/NotificationStack';
import { LevelUpPopup } from './progression/LevelUpPopup';
import { EraCelebration } from './progression/EraCelebration';
import { LibraryModal } from './library/LibraryModal';
import { MayorDashboard } from './MayorDashboard';
import { BrandLogo } from './BrandLogo';

interface UIOverlayProps {
  stats: CityStats;
  progression: ProgressionState;
  selectedTool: BuildingType;
  onSelectTool: (type: BuildingType) => void;
  currentGoal: AIGoal | null;
  newsFeed: NewsItem[];
  onClaimReward: () => void;
  isGeneratingGoal: boolean;
  aiEnabled: boolean;
  onManualSave?: () => void;
  onWipeSave?: () => void;
  hasSave?: boolean;
  onToggleAnalytics?: () => void;
  onToggleStore?: () => void;
  onToggleDev?: () => void;
  onToggleChat?: () => void;
  onToggleTrade?: () => void;
  onToggleVoting?: () => void;
  onToggleAI?: () => void;
  onToggleRegion?: () => void;
  onToggleSettings?: () => void;
  onOpenWorkspaceModal?: () => void;
  onOpenIntroduction?: () => void;
  history: any[]; // Used for MayorDashboard analytics
}

const buildTools = [
  BuildingType.Road,
  BuildingType.Residential,
  BuildingType.Market,
  BuildingType.Workshop,
  BuildingType.Park,
  BuildingType.Services,
  BuildingType.WaterPump,
  BuildingType.Decorations,
  BuildingType.None, // Demolish
];

const getToolIcon = (type: BuildingType) => {
  switch (type) {
    case BuildingType.Road:
      return (
        <div className="w-6 h-6 rounded bg-slate-700 border border-slate-500 relative flex items-center justify-center overflow-hidden">
          <div className="w-full h-1.5 bg-yellow-400 -rotate-45"></div>
        </div>
      );
    case BuildingType.Residential:
      return (
        <div className="w-6 h-6 rounded bg-rose-500 border border-rose-300 flex items-center justify-center shadow">
          <div className="w-3 h-3 bg-rose-300 transform rotate-45 -translate-y-0.5"></div>
        </div>
      );
    case BuildingType.Market:
      return (
        <div className="w-6 h-6 rounded bg-blue-500 border border-blue-300 flex items-center justify-center shadow text-white text-xs">
          🏬
        </div>
      );
    case BuildingType.Workshop:
      return (
        <div className="w-6 h-6 rounded bg-amber-500 border border-amber-300 flex items-center justify-center shadow text-white text-xs">
          🏭
        </div>
      );
    case BuildingType.Park:
      return (
        <div className="w-6 h-6 rounded bg-emerald-500 border border-emerald-300 flex items-center justify-center shadow text-white text-xs">
          🌲
        </div>
      );
    case BuildingType.Services:
      return (
        <div className="w-6 h-6 rounded bg-purple-600 border border-purple-300 flex items-center justify-center shadow text-white text-xs">
          🏢
        </div>
      );
    case BuildingType.WaterPump:
      return (
        <div className="w-6 h-6 rounded bg-orange-500 border border-orange-300 flex items-center justify-center shadow text-amber-200 text-xs font-black">
          ⚡
        </div>
      );
    case BuildingType.Decorations:
      return (
        <div className="w-6 h-6 rounded bg-teal-500 border border-teal-300 flex items-center justify-center shadow text-white text-xs">
          🌳
        </div>
      );
    case BuildingType.None:
      return (
        <div className="w-6 h-6 rounded bg-red-600 border border-red-400 flex items-center justify-center shadow text-white text-xs font-black">
          ✕
        </div>
      );
    default:
      return null;
  }
};

const UIOverlay: React.FC<UIOverlayProps> = ({
  stats,
  progression,
  selectedTool,
  onSelectTool,
  currentGoal,
  newsFeed,
  onClaimReward,
  isGeneratingGoal,
  aiEnabled,
  onManualSave,
  onWipeSave,
  hasSave = false,
  onToggleAnalytics,
  onToggleStore,
  onToggleDev,
  onToggleChat,
  onToggleTrade,
  onToggleVoting,
  onToggleAI,
  onToggleRegion,
  onToggleSettings,
  onOpenWorkspaceModal,
  onOpenIntroduction,
  history
}) => {
  const [isMissionCollapsed, setIsMissionCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [showMarket, setShowMarket] = useState(false);
  const [marketInitialResource, setMarketInitialResource] = useState<string | undefined>(undefined);
  const [showMayorDashboard, setShowMayorDashboard] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('Statistics');
  const weatherConfig = WEATHERS[stats.weather];
  const [currentTime, setCurrentTime] = useState<string>('10:32 AM');

  useEffect(() => {
    soundManager.updateGameplayState({
      isLibraryOrDashboardOpen: showLibrary || showMayorDashboard
    });
  }, [showLibrary, showMayorDashboard]);

  useEffect(() => {
    if (showLibrary) {
      engine.audioEngine.crossfade('library');
    } else {
      engine.audioEngine.restorePreviousTrack();
    }
  }, [showLibrary]);

  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Sync Library Action Registry Events
  useEffect(() => {
    const handleOpenMarket = (data: { resourceId: string }) => {
      setMarketInitialResource(data.resourceId);
      setShowMarket(true);
      setShowLibrary(false);
    };

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'l' || e.key === 'L') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          e.preventDefault();
          setShowLibrary(prev => !prev);
        }
      }
    };

    const unsubOpenMarket = eventBus.on('OPEN_MARKET', handleOpenMarket);
    window.addEventListener('keydown', handleKeyPress);

    return () => {
      unsubOpenMarket();
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  const topActions = [
    { label: 'City Hall', icon: '🏛️', color: 'text-amber-400', onClick: () => { setShowLibrary(false); setShowMayorDashboard(true); } },
    { label: 'Charts', icon: '📈', color: 'text-sky-400', onClick: () => { setShowLibrary(false); onToggleAnalytics && onToggleAnalytics(); } },
    { label: 'Store', icon: '🎁', color: 'text-amber-400', onClick: () => { setShowLibrary(false); onToggleStore && onToggleStore(); } },
    { label: 'Trade', icon: '🛒', color: 'text-emerald-400', onClick: () => { setShowLibrary(false); onToggleTrade && onToggleTrade(); } },
    { label: 'Council', icon: '👥', color: 'text-purple-400', onClick: () => { setShowLibrary(false); onToggleVoting && onToggleVoting(); } },
    { label: 'Intro', icon: '🎬', color: 'text-rose-400', onClick: () => { setShowLibrary(false); onOpenIntroduction && onOpenIntroduction(); } },
    { label: 'Controls', icon: '⚙️', color: 'text-blue-400', onClick: () => { setShowLibrary(false); setIsSidebarOpen(prev => !prev); } },
  ];

  const isDemo = typeof window !== 'undefined' && (window as any).isDemoMode === true;
  
  const filteredTopActions = topActions.filter((action) => {
    if (isDemo) {
      return action.label !== 'Store' && action.label !== 'Trade' && action.label !== 'Council';
    }
    return true;
  });

  const filteredBuildTools = isDemo 
    ? buildTools.filter(type => DEMO_CONFIG.unlockedBuildings.includes(type) || type === BuildingType.None)
    : buildTools;

  const sidebarSections = [
    { id: 'City Feed', icon: '📢', content: 'Real-time updates and public municipal announcements.' },
    { id: 'Statistics', icon: '📊', content: `Population: ${stats.population} | Daily Income: +$${stats.population * 2}` },
    { id: 'Objectives', icon: '🎯', content: currentGoal ? currentGoal.description : 'All municipal directives complete.' },
    { id: 'Research', icon: '🔬', content: 'Tech tree level 1 unlocked. Advanced power grids pending.' },
    { id: 'Notifications', icon: '🔔', content: 'No critical alerts registered.' },
    { id: 'Economy', icon: '💰', content: `Treasury: $${stats.money.toLocaleString()} | Tax Rate: 7%` },
    { id: 'Population', icon: '👥', content: `Citizen happiness: 94%. Housing capacity stable.` },
    { id: 'Achievements', icon: '🏆', content: 'Pioneer Mayor badge unlocked.' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between font-sans z-10 overflow-hidden select-none">
      
      {/* Top Section Stack: Header + Main Banner Stripe (0 space) */}
      <div className="w-full flex flex-col">
        {/* ==================== 1. TOP BAR (THIN HEADER) ==================== */}
        <div className="w-full pointer-events-auto z-40 bg-[#070b14]/90 backdrop-blur-md border-b border-slate-800/80 px-3 py-1.5 flex items-center justify-between gap-3 shadow-lg min-h-[48px]">
          
          {/* Left Side: Workspace & Live Stats */}
          <div className="flex items-center gap-2.5 flex-wrap overflow-x-auto no-scrollbar py-0.5">
            <BrandLogo className="w-6 h-6 shrink-0" />
            {isDemo && (
              <div className="flex items-center gap-1.5 bg-[#4c1d95] border border-violet-500/50 text-violet-300 text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.3)] animate-pulse">
                <span>🚀 DEMO BUILD</span>
              </div>
            )}
            {onOpenWorkspaceModal && (
              <button
                onClick={() => { setShowLibrary(false); onOpenWorkspaceModal(); }}
                className="flex items-center gap-1.5 bg-[#0b1b2b] border border-cyan-500/50 hover:border-cyan-400 text-cyan-300 text-xs font-extrabold px-2.5 py-1 rounded-lg transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
              >
                <span>👥</span>
                <span>Team Workspace</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium shrink-0">
              <span>Live Mayors:</span>
              <span className="bg-slate-900 border border-slate-700/80 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                Solo Mode (Local)
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#062017] border border-emerald-500/40 text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Multiplayer Live</span>
            </div>

            <div className="h-4 w-px bg-slate-800 shrink-0 mx-0.5 hidden md:block"></div>

            {/* PROGRESSION TOP BAR (Library, Era, Level, XP) */}
            <div className="flex items-center gap-3 shrink-0 text-xs font-mono bg-[#0b1220] border border-slate-700/50 rounded-lg px-2 py-0.5 shadow-inner">
              <button 
                onClick={() => setShowLibrary(true)}
                className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer mr-1 group"
              >
                <span className="text-sm group-hover:scale-110 transition-transform">📚</span>
                <span className="font-bold text-[10px] uppercase tracking-wider hidden sm:block">Library</span>
              </button>
              
              <div className="flex items-center gap-1.5">
                <span className="text-[14px]">🏛️</span>
                <span className="font-black text-amber-400">Era {progression.era}</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <span className="text-[14px]">⭐</span>
                <span className="font-black text-white">Level {progression.level}</span>
              </div>
              
              <div className="flex flex-col gap-0.5 ml-2 w-32 hidden lg:flex">
                <div className="flex justify-between text-[8px] font-bold text-slate-400">
                  <span>{progression.xp.toLocaleString()} XP</span>
                  <span>{progressionService.getNextLevelXp().toLocaleString()} XP</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300" 
                    style={{ width: `${progressionService.getProgressPercentage()}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="h-4 w-px bg-slate-800 shrink-0 mx-0.5 hidden md:block"></div>

            {/* Economy/Market Button */}
            <button
              onClick={() => { setShowLibrary(false); setShowMarket(true); }}
              className="flex items-center gap-1.5 bg-[#0b1b2b] border border-amber-500/50 hover:border-amber-400 text-amber-300 text-xs font-extrabold px-2.5 py-1 rounded-lg transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
            >
              <span>⚖️</span>
              <span>Market</span>
            </button>

            <div className="h-4 w-px bg-slate-800 shrink-0 mx-0.5 hidden md:block"></div>

            {/* Stats Badges */}
            <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase font-sans">TREASURY</span>
                <span className="font-black text-emerald-400">${stats.money.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase font-sans">CITIZENS</span>
                <span className="font-black text-cyan-400">{stats.population.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase font-sans">DAY</span>
                <span className="font-black text-white">{stats.day}</span>
              </div>
            </div>

            {/* Weather Badge */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#121929] border border-blue-500/30 text-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0">
              <span>{weatherConfig.icon}</span>
              <span>{weatherConfig.name}</span>
            </div>
          </div>

          {/* Right Side: Compact Icon Buttons */}
          <div className="flex items-center gap-1 shrink-0 ml-auto">
            {filteredTopActions.map((action) => (
              <button
                key={action.label}
                onClick={action.onClick}
                className="flex flex-col items-center justify-center px-2 py-0.5 rounded-lg hover:bg-slate-800/80 transition-all cursor-pointer active:scale-95 group"
                title={action.label}
              >
                <span className={`text-base leading-none group-hover:scale-110 transition-transform ${action.color}`}>{action.icon}</span>
                <span className="text-[10px] font-bold text-slate-300 leading-tight mt-0.5">{action.label}</span>
              </button>
            ))}
          </div>

        </div>

        {/* ==================== MAIN BANNER STRIPE (JUST UNDER HEADER WITH 0 SPACE, HALF HEIGHT) ==================== */}
        <div className="w-full pointer-events-auto z-40 bg-[#070b14]/95 backdrop-blur-md border-b border-slate-800/80 px-3 py-0.5 flex items-center justify-between gap-3 text-[10px] font-mono text-slate-300 shadow-sm min-h-[22px]">
          <div className="flex items-center gap-1.5 shrink-0 text-emerald-400 font-extrabold tracking-wider uppercase text-[10px]">
            <span>📈</span>
            <span>CITY FEED</span>
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap text-[10px] text-slate-300 truncate">
            {newsFeed.length > 0 ? (
              <span className="animate-pulse">
                • {newsFeed.slice(-2).map(n => n.text).join('  •  ')}
              </span>
            ) : (
              <span>• A friendly stray kitten is appointed Deputy Mayor of AtherionHQ!  •  AtherionHQ auto-saved successfully on Day {stats.day}!</span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] text-slate-400 font-bold">{currentTime}</span>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-slate-300 hover:text-white px-1 rounded hover:bg-slate-800 transition-colors cursor-pointer text-xs font-black"
              title="Toggle Menu / Sidebar"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* ==================== TWO FLOATING SCREENS (TOP RIGHT SIDE, BOX WIDTH RESIZED TO HALF) ==================== */}
      
      {/* Screen 1: AI MISSION FLOATING CARD */}
      <div className="absolute top-20 right-4 pointer-events-auto z-30 w-44 sm:w-48 transition-all duration-300">
        <div className="bg-[#090e1a]/90 backdrop-blur-xl border border-slate-700/60 rounded-xl p-2 shadow-2xl text-white">
          
          {/* Card Header */}
          <div className="flex justify-between items-center pb-1 border-b border-slate-800/60">
            <span className="font-extrabold text-[10px] tracking-wider text-cyan-400 flex items-center gap-1 uppercase truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shrink-0"></span>
              <span className="truncate">AI MISSION</span>
            </span>
            <button 
              onClick={() => setIsMissionCollapsed(!isMissionCollapsed)}
              className="text-slate-400 hover:text-white text-[10px] px-1 py-0.5 rounded hover:bg-slate-800 transition-colors cursor-pointer shrink-0 ml-1"
              title={isMissionCollapsed ? "Expand" : "Collapse"}
            >
              {isMissionCollapsed ? '＋' : '━'}
            </button>
          </div>

          {/* Card Body */}
          {!isMissionCollapsed && (
            <div className="mt-1.5 space-y-2">
              {aiEnabled ? (
                currentGoal ? (
                  <>
                    <p className="text-[10px] text-slate-200 italic leading-snug font-medium line-clamp-3">
                      "{currentGoal.description}"
                    </p>
                    
                    <div className="flex flex-col gap-1 pt-0.5">
                      <div className="text-[10px] font-bold text-slate-300 truncate">
                        Target: <span className="font-mono font-black text-white">
                          {currentGoal.targetType === 'building_count' ? `${BUILDINGS[currentGoal.buildingType!].name} ${currentGoal.targetValue}` : 
                           currentGoal.targetType === 'money' ? `$${currentGoal.targetValue}` : `Pop ${currentGoal.targetValue}`}
                        </span>
                      </div>

                      {currentGoal.completed ? (
                        <button
                          onClick={onClaimReward}
                          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-[10px] py-0.5 px-2 rounded-full shadow transition-all animate-bounce border border-emerald-400/60 cursor-pointer text-center w-full"
                        >
                          Collect +${currentGoal.reward}
                        </button>
                      ) : (
                        <div className="bg-[#2a1e06] border border-amber-500/50 text-amber-300 font-mono font-black text-[10px] px-2 py-0.5 rounded-full shadow-inner text-center">
                          +${currentGoal.reward}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-[10px] text-slate-400 italic">Analyzing layout...</p>
                )
              ) : (
                <p className="text-[10px] text-slate-400 italic">Sandbox mode active.</p>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Screen 2: COLLAPSIBLE SIDEBAR DRAWER / DASHBOARD PANEL */}
      {isSidebarOpen && (
        <div className="absolute top-20 right-52 sm:right-56 pointer-events-auto z-30 w-36 sm:w-40 max-h-[calc(100vh-140px)] overflow-y-auto bg-[#070b14]/95 backdrop-blur-xl border border-slate-700/80 rounded-xl p-2 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-white space-y-1.5">
          <div className="flex items-center justify-between pb-1 border-b border-slate-800">
            <span className="text-[10px] font-extrabold uppercase text-cyan-400 tracking-wider truncate">⚡ Dashboard</span>
            <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-white text-[10px] cursor-pointer shrink-0 ml-1">✕</button>
          </div>

          <div className="space-y-1">
            {sidebarSections.map((sec) => {
              const isOpen = activeAccordion === sec.id;
              return (
                <div key={sec.id} className="border border-slate-800 rounded-lg overflow-hidden bg-slate-900/60">
                  <button
                    onClick={() => setActiveAccordion(isOpen ? null : sec.id)}
                    className="w-full flex items-center justify-between p-1.5 text-[10px] font-bold text-slate-200 hover:bg-slate-800/80 transition-colors cursor-pointer text-left gap-1"
                  >
                    <span className="flex items-center gap-1 truncate">
                      <span className="shrink-0">{sec.icon}</span>
                      <span className="truncate">{sec.id}</span>
                    </span>
                    <span className="text-slate-500 text-[9px] shrink-0">{isOpen ? '▲' : '▼'}</span>
                  </button>
                  {isOpen && (
                    <div className="p-1.5 bg-slate-950/80 text-[9px] text-slate-300 font-mono border-t border-slate-800/60 animate-in fade-in duration-100 break-words">
                      {sec.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-1.5 border-t border-slate-800 flex flex-col gap-1">
            {onManualSave && (
              <button onClick={onManualSave} className="w-full bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold py-1 rounded border border-slate-600 transition-all cursor-pointer text-center">
                💾 Save
              </button>
            )}
            {onToggleSettings && (
              <button onClick={onToggleSettings} className="w-full bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold py-1 rounded border border-slate-600 transition-all cursor-pointer text-center">
                ⚙️ Settings
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== 4. BOTTOM BAR / FOOTER (ELEMENT BANNER INSIDE FOOTER, HALF HEIGHT) ==================== */}
      <div className="w-full pointer-events-auto z-40 bg-[#070b14]/95 backdrop-blur-xl border-t border-slate-800/80 p-1 sm:p-1.5 flex flex-col gap-1 shadow-2xl">
        
        {/* Element Banner (Building Category Tools Grid) */}
        <div className="flex items-center justify-start sm:justify-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 px-1">
          {filteredBuildTools.map((type) => {
            const config = BUILDINGS[type];
            const isSelected = selectedTool === type;
            const isBulldoze = type === BuildingType.None;
            const isUnlocked = isBulldoze || (progression.unlockedBuildings && progression.unlockedBuildings.includes(type));
            const canAfford = stats.money >= config.cost;

            return (
              <button
                key={type}
                onClick={() => onSelectTool(type)}
                disabled={!isBulldoze && (!canAfford || !isUnlocked)}
                className={`
                  relative flex items-center justify-center gap-1.5 rounded-lg transition-all flex-shrink-0 cursor-pointer px-2 py-0.5
                  min-w-[65px] sm:min-w-[78px] h-[30px] sm:h-[33px] border
                  ${isSelected 
                    ? 'border-cyan-400 bg-[#0d1f33] shadow-[0_0_10px_rgba(34,211,238,0.35)] scale-105 z-10' 
                    : 'border-slate-800 bg-[#0c1220]/90 hover:bg-[#121a2e]'}
                  ${!isBulldoze && (!canAfford || !isUnlocked) ? 'opacity-40 cursor-not-allowed' : 'active:scale-95'}
                `}
                title={isUnlocked || isBulldoze ? config.description : '🔒 Locked: Elevate your colony level first'}
              >
                <div className="scale-75 origin-center shrink-0">
                  {getToolIcon(type)}
                </div>
                <div className="flex flex-col items-start leading-none truncate">
                  <span className="text-[10px] font-extrabold text-white truncate">{config.name}</span>
                  <span className={`text-[9px] font-mono font-bold mt-0.5 ${canAfford || isBulldoze ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isUnlocked || isBulldoze ? `$${config.cost}` : '🔒 Locked'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>

      {/* Progression Popups and Modals */}
      <NotificationStack />
      <LevelUpPopup />
      <EraCelebration />
      {showMarket && (
        <MarketModal 
          initialResourceId={marketInitialResource} 
          onClose={() => {
            setShowMarket(false);
            setMarketInitialResource(undefined);
          }} 
        />
      )}
      
      <LibraryModal 
        isOpen={showLibrary} 
        onClose={() => setShowLibrary(false)} 
        progression={progression} 
      />

      {showMayorDashboard && (
        <MayorDashboard 
          stats={stats} 
          era={progression.era} 
          level={progression.level} 
          onClose={() => setShowMayorDashboard(false)} 
          history={history}
        />
      )}

    </div>
  );
};

export default UIOverlay;
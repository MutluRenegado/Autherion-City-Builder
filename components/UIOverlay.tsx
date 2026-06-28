/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import React, { useEffect, useRef, useState } from 'react';
import { BuildingType, CityStats, AIGoal, NewsItem, WeatherType } from '../types';
import { BUILDINGS, WEATHERS } from '../constants';
import { PresenceBar } from './multiplayer/PresenceBar';
import { X, LayoutDashboard, TrendingUp, Landmark, Newspaper, Settings as SettingsIcon, ShieldAlert } from 'lucide-react';

interface UIOverlayProps {
  stats: CityStats;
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
}

const tools = [
  BuildingType.None, // Bulldoze
  BuildingType.Road,
  BuildingType.Residential,
  BuildingType.Commercial,
  BuildingType.Industrial,
  BuildingType.Park,
];

const ToolButton: React.FC<{
  type: BuildingType;
  isSelected: boolean;
  onClick: () => void;
  money: number;
}> = ({ type, isSelected, onClick, money }) => {
  const config = BUILDINGS[type];
  const canAfford = money >= config.cost;
  const isBulldoze = type === BuildingType.None;
  
  const bgColor = isBulldoze ? config.color : config.color;

  return (
    <button
      onClick={onClick}
      disabled={!isBulldoze && !canAfford}
      className={`
        relative flex flex-col items-center justify-center rounded-2xl border-2 transition-all shadow-xl backdrop-blur-md flex-shrink-0 p-1.5 min-h-[48px]
        w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22
        ${isSelected ? 'border-cyan-400 bg-cyan-950/80 scale-105 z-10 shadow-cyan-500/20' : 'border-slate-700/80 bg-slate-950/90 hover:bg-slate-900'}
        ${!isBulldoze && !canAfford ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer active:scale-95'}
      `}
      title={config.description}
    >
      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl mb-1 border border-black/30 shadow-inner flex items-center justify-center overflow-hidden shrink-0" style={{ backgroundColor: isBulldoze ? 'transparent' : bgColor }}>
        {isBulldoze && <div className="w-full h-full bg-rose-600 text-white flex justify-center items-center font-black text-lg sm:text-xl">✕</div>}
        {type === BuildingType.Road && <div className="w-full h-2.5 bg-slate-800 transform -rotate-45"></div>}
      </div>
      <span className="text-[11px] sm:text-xs font-extrabold text-white uppercase tracking-wider drop-shadow leading-none mb-0.5">{config.name}</span>
      {config.cost > 0 && (
        <span className={`text-[11px] sm:text-xs font-mono font-bold leading-none ${canAfford ? 'text-emerald-300' : 'text-rose-400'}`}>${config.cost}</span>
      )}
    </button>
  );
};

const UIOverlay: React.FC<UIOverlayProps> = ({
  stats,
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
  onOpenWorkspaceModal
}) => {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [infoTab, setInfoTab] = useState<'overview' | 'economy' | 'government' | 'news'>('overview');
  const newsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll news when news tab or news feed updates
  useEffect(() => {
    if (newsRef.current && (infoTab === 'news' || !isInfoOpen)) {
      newsRef.current.scrollTop = newsRef.current.scrollHeight;
    }
  }, [newsFeed, infoTab, isInfoOpen]);

  return (
    <>
      {/* ==================== GAME MODE (STATE 1: DEFAULT) ==================== */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 sm:p-5 md:p-6 font-sans z-10 pt-[max(3.5rem,env(safe-area-inset-top,56px))] pb-[max(0.75rem,env(safe-area-inset-bottom,16px))] pl-[max(0.5rem,env(safe-area-inset-left,16px))] pr-[max(0.5rem,env(safe-area-inset-right,16px))]">
        
        {/* Minimal Compact Top HUD Header */}
        <div className="flex items-center justify-between gap-2.5 w-full max-w-full pointer-events-auto">
          
          {/* Dashboard / Information System Toggle Button */}
          <button
            onClick={() => setIsInfoOpen(true)}
            className="flex items-center space-x-2.5 bg-slate-950/95 hover:bg-slate-900 border-2 border-cyan-400/80 px-4 py-2.5 rounded-2xl text-white font-extrabold text-xs sm:text-sm md:text-base transition-all shadow-2xl shadow-cyan-950/50 active:scale-95 cursor-pointer min-h-[48px]"
            title="Open City Information Workspace"
          >
            <LayoutDashboard className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span>Dashboard</span>
            {currentGoal?.completed && (
              <span className="flex h-3 w-3 relative ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            )}
          </button>

          {/* Compact Quick Stats Pill */}
          <div className="bg-slate-950/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl px-4 py-2 flex items-center gap-3.5 text-white shadow-2xl min-h-[48px]">
            <div className="flex items-center gap-1.5 font-mono font-black text-emerald-400 text-xs sm:text-sm md:text-base">
              <span className="text-slate-400 text-xs font-sans hidden xs:inline">Treasury:</span>
              <span>${stats.money.toLocaleString()}</span>
            </div>
            <div className="w-px h-5 bg-slate-700/80"></div>
            <div className="flex items-center gap-1.5 font-mono font-black text-cyan-300 text-xs sm:text-sm md:text-base">
              <span className="text-slate-400 text-xs font-sans hidden xs:inline">Pop:</span>
              <span>{stats.population.toLocaleString()}</span>
            </div>
            <div className="w-px h-5 bg-slate-700/80 hidden sm:block"></div>
            <div className="hidden sm:flex items-center gap-1.5 font-mono font-bold text-white text-xs sm:text-sm">
              <span className="text-slate-400 font-sans">Day</span>
              <span>{stats.day}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Build Toolbar */}
        <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-end pointer-events-auto mt-auto gap-3 w-full max-w-full">
          <div className="flex gap-2 bg-slate-950/95 p-2 sm:p-2.5 rounded-2xl border border-slate-700/80 backdrop-blur-xl shadow-2xl w-full md:w-auto overflow-x-auto no-scrollbar justify-start">
            <div className="flex gap-2 min-w-max px-1">
              {tools.map((type) => (
                <ToolButton
                  key={type}
                  type={type}
                  isSelected={selectedTool === type}
                  onClick={() => onSelectTool(type)}
                  money={stats.money}
                />
              ))}
            </div>
            <div className="text-xs text-slate-400 uppercase writing-mode-vertical flex items-center justify-center font-extrabold tracking-widest border-l border-slate-800 pl-2 ml-1 select-none">Build</div>
          </div>
        </div>
        
        {/* Credits */}
        <div className="absolute bottom-1 right-3 text-xs text-white/40 font-mono text-right pointer-events-auto hover:text-white/80 transition-colors">
          <a href="https://x.com/ammaar" target="_blank" rel="noreferrer">Created by @ammaar</a>
        </div>
      </div>


      {/* ==================== INFORMATION MODE (STATE 2: DYNAMIC OVERLAY WORKSPACE) ==================== */}
      
      {/* Dark Backdrop Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity duration-300 z-40 ${isInfoOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsInfoOpen(false)} 
      />

      {/* Sliding Information Workspace Panel */}
      <div className={`fixed top-0 inset-x-0 mx-auto w-[94%] max-w-5xl max-h-[90vh] bg-slate-950/95 border-2 border-slate-700/80 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-300 z-50 overflow-hidden flex flex-col mt-[max(1rem,env(safe-area-inset-top,24px))] ${isInfoOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        
        {/* Panel Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/90 gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-cyan-500/10 rounded-2xl border border-cyan-400/30">
              <LayoutDashboard className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white tracking-wide">City Management Workspace</h2>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">AtherionHQ • Executive Overview & Telemetry</p>
            </div>
          </div>

          <button 
            onClick={() => setIsInfoOpen(false)}
            className="self-end sm:self-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-2xl border border-slate-600 transition-all font-extrabold text-xs sm:text-sm flex items-center space-x-1.5 active:scale-95 cursor-pointer min-h-[48px]"
          >
            <X className="w-5 h-5" />
            <span>Close Workspace</span>
          </button>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="bg-slate-900/80 p-2 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0 no-scrollbar">
          <button
            onClick={() => setInfoTab('overview')}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all min-h-[48px] shrink-0 ${
              infoTab === 'overview' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview & Mission</span>
          </button>

          <button
            onClick={() => setInfoTab('economy')}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all min-h-[48px] shrink-0 ${
              infoTab === 'economy' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Economy & Trade</span>
          </button>

          <button
            onClick={() => setInfoTab('government')}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all min-h-[48px] shrink-0 ${
              infoTab === 'government' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>Government & Multiplayer</span>
          </button>

          <button
            onClick={() => setInfoTab('news')}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all min-h-[48px] shrink-0 ${
              infoTab === 'news' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>City News & Feed</span>
          </button>
        </div>

        {/* Scrollable Workspace Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* TAB 1: OVERVIEW & MISSION */}
          {infoTab === 'overview' && (
            <div className="space-y-6">
              {/* Full Stats Breakdown Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Treasury Balance</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-2">${stats.money.toLocaleString()}</span>
                </div>
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Total Population</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-cyan-300 mt-2">{stats.population.toLocaleString()}</span>
                </div>
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Simulation Day</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-white mt-2">{stats.day}</span>
                </div>
                {(() => {
                  const weatherConfig = WEATHERS[stats.weather];
                  return (
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                      <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Climate Conditions</span>
                      <div className={`flex items-center gap-2 mt-2 font-extrabold text-sm sm:text-base ${weatherConfig.color}`}>
                        <span className="text-xl">{weatherConfig.icon}</span>
                        <span className="uppercase tracking-wider">{weatherConfig.name}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* AI Advisor Mission Panel */}
              <div className={`bg-indigo-950/90 text-white rounded-3xl border-2 border-indigo-500/60 p-5 shadow-xl ${!aiEnabled ? 'opacity-80' : ''}`}>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-black uppercase text-xs sm:text-sm tracking-widest text-indigo-200 flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${isGeneratingGoal ? 'bg-amber-400 animate-ping' : 'bg-cyan-400 animate-pulse'}`}></span>
                    Active AI Advisor Mission
                  </span>
                  {isGeneratingGoal && <span className="text-xs font-mono text-amber-300 animate-pulse">Synthesizing...</span>}
                </div>

                {aiEnabled ? (
                  currentGoal ? (
                    <div className="space-y-4">
                      <p className="text-base sm:text-lg font-medium text-indigo-100 leading-relaxed">"{currentGoal.description}"</p>
                      
                      <div className="flex flex-wrap justify-between items-center bg-indigo-900/60 p-3 rounded-2xl border border-indigo-700/60 gap-2">
                        <div className="text-xs sm:text-sm text-slate-200 font-bold">
                          Objective: <span className="font-mono text-white text-sm sm:text-base">
                            {currentGoal.targetType === 'building_count' ? BUILDINGS[currentGoal.buildingType!].name : 
                             currentGoal.targetType === 'money' ? '$' : 'Pop.'} {currentGoal.targetValue}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm text-amber-300 font-black font-mono bg-amber-950/80 px-3.5 py-1.5 rounded-xl border border-amber-500/60">
                          Reward: +${currentGoal.reward}
                        </div>
                      </div>

                      {currentGoal.completed && (
                        <button
                          onClick={() => { onClaimReward(); setIsInfoOpen(false); }}
                          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3 px-6 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.7)] transition-all animate-bounce text-sm sm:text-base uppercase tracking-wider border border-emerald-400/60 cursor-pointer min-h-[48px]"
                        >
                          Collect Reward (+${currentGoal.reward})
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="text-sm text-slate-300 italic py-2">Analyzing municipal data & waiting for next objective...</div>
                  )
                ) : (
                  <div className="text-sm text-indigo-200 py-2">Sandbox mode active. No AI objectives currently constrained.</div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ECONOMY & TRADE */}
          {infoTab === 'economy' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {onToggleStore && (
                <button
                  onClick={() => { onToggleStore(); setIsInfoOpen(false); }}
                  className="p-5 bg-amber-950/40 hover:bg-amber-950/70 border-2 border-amber-800/80 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-2xl">🎁</span>
                    <span className="text-xs font-bold uppercase text-amber-400 bg-amber-950 px-2.5 py-1 rounded-lg border border-amber-800">Shop</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-amber-200 group-hover:text-white">Game Store & Rewards</h3>
                    <p className="text-xs text-slate-400 mt-1">Unlock boosters, seasonal packs, and municipal coins.</p>
                  </div>
                </button>
              )}

              {onToggleTrade && (
                <button
                  onClick={() => { onToggleTrade(); setIsInfoOpen(false); }}
                  className="p-5 bg-emerald-950/40 hover:bg-emerald-950/70 border-2 border-emerald-800/80 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-2xl">🛒</span>
                    <span className="text-xs font-bold uppercase text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">Exchange</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-emerald-200 group-hover:text-white">Trade Market Exchange</h3>
                    <p className="text-xs text-slate-400 mt-1">Export surplus commodities and trade resources with regional mayors.</p>
                  </div>
                </button>
              )}

              {onToggleAnalytics && (
                <button
                  onClick={() => { onToggleAnalytics(); setIsInfoOpen(false); }}
                  className="p-5 bg-slate-900 hover:bg-slate-800 border-2 border-slate-700 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-2xl">📊</span>
                    <span className="text-xs font-bold uppercase text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">Telemetry</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white">Growth Charts & Analytics</h3>
                    <p className="text-xs text-slate-400 mt-1">Inspect financial income trajectories and population curves.</p>
                  </div>
                </button>
              )}
            </div>
          )}

          {/* TAB 3: GOVERNMENT & MULTIPLAYER */}
          {infoTab === 'government' && (
            <div className="space-y-4">
              {onOpenWorkspaceModal && (
                <PresenceBar onOpenWorkspaceModal={() => { onOpenWorkspaceModal(); setIsInfoOpen(false); }} />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {onToggleVoting && (
                  <button
                    onClick={() => { onToggleVoting(); setIsInfoOpen(false); }}
                    className="p-5 bg-purple-950/40 hover:bg-purple-950/70 border-2 border-purple-800/80 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2xl">🗳️</span>
                      <span className="text-xs font-bold uppercase text-purple-400 bg-purple-950 px-2.5 py-1 rounded-lg border border-purple-800">Policy</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-purple-200 group-hover:text-white">Governance Council</h3>
                      <p className="text-xs text-slate-400 mt-1">Vote on municipal ordinances, tax rates, and regional policies.</p>
                    </div>
                  </button>
                )}

                {onToggleAI && (
                  <button
                    onClick={() => { onToggleAI(); setIsInfoOpen(false); }}
                    className="p-5 bg-blue-950/40 hover:bg-blue-950/70 border-2 border-blue-800/80 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2xl">🤖</span>
                      <span className="text-xs font-bold uppercase text-blue-400 bg-blue-950 px-2.5 py-1 rounded-lg border border-blue-800">AI Staff</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-blue-200 group-hover:text-white">Specialist AI Advisors</h3>
                      <p className="text-xs text-slate-400 mt-1">Consult with specialized AI advisors for zoning, power, and environmental advice.</p>
                    </div>
                  </button>
                )}

                {onToggleRegion && (
                  <button
                    onClick={() => { onToggleRegion(); setIsInfoOpen(false); }}
                    className="p-5 bg-teal-950/40 hover:bg-teal-950/70 border-2 border-teal-800/80 rounded-3xl text-left transition-all flex flex-col justify-between min-h-[120px] cursor-pointer group active:scale-95"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2xl">🌐</span>
                      <span className="text-xs font-bold uppercase text-teal-400 bg-teal-950 px-2.5 py-1 rounded-lg border border-teal-800">World</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-teal-200 group-hover:text-white">Regional Map World</h3>
                      <p className="text-xs text-slate-400 mt-1">Explore neighbor cities and expand your regional territory network.</p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: CITY NEWS & SYSTEM */}
          {infoTab === 'news' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* News Feed Stream */}
              <div className="lg:col-span-2 bg-slate-900/90 rounded-3xl border border-slate-800 p-4 flex flex-col h-72">
                <h3 className="text-sm font-extrabold uppercase text-slate-200 mb-3 flex items-center justify-between">
                  <span>Live City Bulletin Stream</span>
                  <span className={`w-2 h-2 rounded-full ${aiEnabled ? 'bg-rose-500 animate-pulse' : 'bg-slate-500'}`}></span>
                </h3>
                <div ref={newsRef} className="flex-1 overflow-y-auto space-y-2.5 pr-2 font-mono text-xs sm:text-sm">
                  {newsFeed.length === 0 && <div className="text-slate-500 italic text-center mt-12">No active news broadcasts recorded.</div>}
                  {newsFeed.map((news) => (
                    <div key={news.id} className={`
                      border-l-4 pl-3 py-2 rounded-r-xl leading-snug relative
                      ${news.type === 'positive' ? 'border-emerald-500 text-emerald-200 bg-emerald-950/40' : ''}
                      ${news.type === 'negative' ? 'border-rose-500 text-rose-200 bg-rose-950/40' : ''}
                      ${news.type === 'neutral' ? 'border-sky-400 text-sky-100 bg-sky-950/40' : ''}
                    `}>
                      <span className="opacity-60 text-[10px] absolute top-1.5 right-2">{new Date(Number(news.id.split('.')[0])).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      {news.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* System Controls Card */}
              <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-3 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-black text-white mb-1">System Controls</h3>
                  <p className="text-xs text-slate-400">Manage local game saves and configuration parameters.</p>
                </div>

                <div className="space-y-2.5">
                  {onManualSave && (
                    <button
                      onClick={() => { onManualSave(); setIsInfoOpen(false); }}
                      className="w-full py-3 px-4 text-xs sm:text-sm font-extrabold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-2xl shadow transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[48px] active:scale-95"
                    >
                      <span className="text-base">💾</span>
                      <span>Manual Save Game</span>
                    </button>
                  )}

                  {onToggleSettings && (
                    <button
                      onClick={() => { onToggleSettings(); setIsInfoOpen(false); }}
                      className="w-full py-3 px-4 text-xs sm:text-sm font-extrabold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-2xl shadow transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[48px] active:scale-95"
                    >
                      <SettingsIcon className="w-4 h-4 text-cyan-400" />
                      <span>Control Settings</span>
                    </button>
                  )}

                  {hasSave && onWipeSave && (
                    <button
                      onClick={() => {
                        if (confirm("Are you sure you want to delete your saved city? This action cannot be undone.")) {
                          onWipeSave();
                          setIsInfoOpen(false);
                        }
                      }}
                      className="w-full py-3 px-4 text-xs sm:text-sm font-extrabold text-rose-400 hover:text-rose-300 bg-rose-950/30 hover:bg-rose-950/50 border border-rose-900/60 rounded-2xl shadow transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[48px] active:scale-95"
                    >
                      <span className="text-base">🗑️</span>
                      <span>Delete Local Save</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </>
  );
};

export default UIOverlay;
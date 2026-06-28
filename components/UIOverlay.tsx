/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import React, { useEffect, useRef } from 'react';
import { BuildingType, CityStats, AIGoal, NewsItem, WeatherType } from '../types';
import { BUILDINGS, WEATHERS } from '../constants';
import { PresenceBar } from './multiplayer/PresenceBar';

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
        relative flex flex-col items-center justify-center rounded-2xl border-2 transition-all shadow-xl backdrop-blur-md flex-shrink-0 p-1.5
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
  const newsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll news
  useEffect(() => {
    if (newsRef.current) {
      newsRef.current.scrollTop = newsRef.current.scrollHeight;
    }
  }, [newsFeed]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 sm:p-5 md:p-6 font-sans z-10 pt-[max(3.5rem,env(safe-area-inset-top,56px))] pb-[max(0.75rem,env(safe-area-inset-bottom,16px))] pl-[max(0.5rem,env(safe-area-inset-left,16px))] pr-[max(0.5rem,env(safe-area-inset-right,16px))]">
      
      {/* Top Stack: PresenceBar + Stats & AI Goal */}
      <div className="flex flex-col gap-3 w-full max-w-full pointer-events-auto">
        
        {/* Row 1: Presence Bar (Team Workspace & Multiplayer Status) */}
        {onOpenWorkspaceModal && (
          <PresenceBar onOpenWorkspaceModal={onOpenWorkspaceModal} />
        )}

        {/* Row 2: Main Stats & Goal Panel */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-3 w-full">
          
          {/* Main Stats Card */}
          <div className="bg-slate-950/95 text-white p-3 sm:p-4 rounded-2xl border border-slate-700/80 shadow-2xl backdrop-blur-xl flex flex-wrap gap-3 sm:gap-5 items-center justify-between lg:justify-start w-full lg:w-auto">
            
            {/* Treasury */}
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm text-slate-300 uppercase font-extrabold tracking-wider">Treasury</span>
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-400 font-mono drop-shadow-lg">${stats.money.toLocaleString()}</span>
            </div>
            <div className="w-px h-8 sm:h-10 bg-slate-700/80"></div>

            {/* Citizens */}
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm text-slate-300 uppercase font-extrabold tracking-wider">Citizens</span>
              <span className="text-lg sm:text-xl md:text-2xl font-black text-cyan-300 font-mono drop-shadow-lg">{stats.population.toLocaleString()}</span>
            </div>
            <div className="w-px h-8 sm:h-10 bg-slate-700/80"></div>

            {/* Day */}
            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm text-slate-300 uppercase font-extrabold tracking-wider">Day</span>
              <span className="text-lg sm:text-xl font-black text-white font-mono">{stats.day}</span>
            </div>
            <div className="w-px h-8 sm:h-10 bg-slate-700/80"></div>
            
            {/* Weather */}
            {(() => {
              const weatherConfig = WEATHERS[stats.weather];
              return (
                <div className="flex flex-col items-start relative group cursor-help pointer-events-auto">
                  <span className="text-xs sm:text-sm text-slate-300 uppercase font-extrabold tracking-wider">Weather</span>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs sm:text-sm font-black ${weatherConfig.color}`}>
                    <span className="text-base sm:text-lg">{weatherConfig.icon}</span>
                    <span className="uppercase tracking-wider">{weatherConfig.name}</span>
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-950/95 border border-slate-700 text-white rounded-2xl p-4 shadow-2xl w-68 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 text-xs leading-relaxed z-50">
                    <div className="font-extrabold text-amber-300 text-sm mb-1 flex items-center gap-2">
                      <span>{weatherConfig.icon}</span>
                      <span>{weatherConfig.name}</span>
                    </div>
                    <div className="text-slate-300 font-medium">{weatherConfig.description}</div>
                    
                    <div className="mt-2.5 pt-2 border-t border-slate-800 font-mono text-xs text-slate-400">
                      <div className="font-bold text-slate-200 mb-1">Economic Adjustments:</div>
                      {Object.entries(weatherConfig.buildingModifiers).map(([bld, val]) => (
                        <div key={bld} className="flex justify-between mt-0.5">
                          <span>{bld} modifiers:</span>
                          <span className={val > 1.0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                            {val > 1.0 ? '+' : ''}{Math.round((val - 1.0) * 100)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Quick Action Buttons Row */}
            <div className="w-full lg:w-auto flex items-center gap-2 flex-wrap pt-2 lg:pt-0 lg:pl-3 border-t lg:border-t-0 lg:border-l border-slate-800 pointer-events-auto">
              {onToggleAnalytics && (
                <button
                  onClick={onToggleAnalytics}
                  className="px-3 py-2 rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer shadow-md flex items-center gap-1.5 active:scale-95"
                  title="View Money & Population Growth Charts"
                >
                  <span className="text-base">📊</span>
                  <span>Charts</span>
                </button>
              )}

              {onToggleStore && (
                <button
                  onClick={onToggleStore}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-amber-300 hover:text-amber-200 bg-amber-950/60 border border-amber-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Game Store & Rewards"
                >
                  <span className="text-base">🎁</span>
                  <span>Store</span>
                </button>
              )}

              {onManualSave && (
                <button
                  onClick={onManualSave}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Manually save your city state"
                >
                  <span className="text-base">💾</span>
                  <span>Save</span>
                </button>
              )}

              {hasSave && onWipeSave && (
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to delete your saved city? This action cannot be undone.")) {
                      onWipeSave();
                    }
                  }}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-rose-400 hover:text-rose-300 bg-rose-950/30 hover:bg-rose-950/50 border border-rose-900/60 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Delete current local storage save"
                >
                  <span className="text-base">🗑️</span>
                  <span>Wipe</span>
                </button>
              )}

              {onToggleChat && (
                <button
                  onClick={onToggleChat}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-cyan-300 bg-cyan-950/80 border border-cyan-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Team Chat & Audit Log"
                >
                  <span className="text-base">💬</span>
                  <span>Chat</span>
                </button>
              )}

              {onToggleTrade && (
                <button
                  onClick={onToggleTrade}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-emerald-300 bg-emerald-950/80 border border-emerald-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Trade Exchange"
                >
                  <span className="text-base">🛒</span>
                  <span>Trade</span>
                </button>
              )}

              {onToggleVoting && (
                <button
                  onClick={onToggleVoting}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-purple-300 bg-purple-950/80 border border-purple-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Governance Council Voting"
                >
                  <span className="text-base">🗳️</span>
                  <span>Council</span>
                </button>
              )}

              {onToggleAI && (
                <button
                  onClick={onToggleAI}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-blue-300 bg-blue-950/80 border border-blue-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open AI Specialist Advisors"
                >
                  <span className="text-base">🤖</span>
                  <span>Advisors</span>
                </button>
              )}

              {onToggleRegion && (
                <button
                  onClick={onToggleRegion}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-teal-300 bg-teal-950/80 border border-teal-800/80 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Regional Map World"
                >
                  <span className="text-base">🌐</span>
                  <span>Region</span>
                </button>
              )}

              {onToggleSettings && (
                <button
                  onClick={onToggleSettings}
                  className="px-3 py-2 text-xs sm:text-sm font-extrabold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  title="Open Control Settings"
                >
                  <span className="text-base">⚙️</span>
                  <span>Settings</span>
                </button>
              )}
            </div>

          </div>

          {/* AI Goal / Mission Panel */}
          <div className={`w-full lg:w-96 bg-indigo-950/95 text-white rounded-2xl border-2 border-indigo-500/60 shadow-[0_0_25px_rgba(99,102,241,0.4)] backdrop-blur-xl overflow-hidden transition-all ${!aiEnabled ? 'opacity-80 grayscale-[0.4]' : ''}`}>
            <div className="bg-indigo-900/90 px-4 py-2 flex justify-between items-center border-b border-indigo-700/80">
              <span className="font-extrabold uppercase text-xs sm:text-sm tracking-widest flex items-center gap-2 shadow-sm text-indigo-100">
                {aiEnabled ? (
                  <>
                    <span className={`w-2.5 h-2.5 rounded-full ${isGeneratingGoal ? 'bg-amber-400 animate-ping' : 'bg-cyan-400 animate-pulse'}`}></span>
                    AI City Advisor Mission
                  </>
                ) : (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    Sandbox Mode
                  </>
                )}
              </span>
              {isGeneratingGoal && aiEnabled && <span className="text-xs animate-pulse text-amber-300 font-mono font-bold">Generating Mission...</span>}
            </div>
            
            <div className="p-4">
              {aiEnabled ? (
                currentGoal ? (
                  <>
                    <p className="text-sm sm:text-base md:text-lg font-medium text-indigo-100 mb-3 leading-relaxed drop-shadow">"{currentGoal.description}"</p>
                    
                    <div className="flex justify-between items-center mt-2 bg-indigo-900/60 p-2.5 rounded-xl border border-indigo-700/60">
                      <div className="text-xs sm:text-sm text-slate-200 font-medium">
                        Target: <span className="font-mono font-bold text-white text-sm sm:text-base">
                          {currentGoal.targetType === 'building_count' ? BUILDINGS[currentGoal.buildingType!].name : 
                           currentGoal.targetType === 'money' ? '$' : 'Pop.'} {currentGoal.targetValue}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-amber-300 font-black font-mono bg-amber-950/80 px-3 py-1 rounded-lg border border-amber-500/60">
                        +${currentGoal.reward}
                      </div>
                    </div>
    
                    {currentGoal.completed && (
                      <button
                        onClick={onClaimReward}
                        className="mt-3 w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-2.5 px-5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.7)] transition-all animate-bounce text-sm sm:text-base uppercase tracking-wider border border-emerald-400/60 cursor-pointer active:scale-95"
                      >
                        Claim Reward (+${currentGoal.reward})
                      </button>
                    )}
                  </>
                ) : (
                  <div className="text-sm text-slate-300 py-3 italic flex items-center gap-2.5 font-medium">
                    <svg className="animate-spin h-5 w-5 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing city data & synthesizing mission...
                  </div>
                )
              ) : (
                <div className="text-sm text-indigo-200/90 py-1.5 font-medium">
                   <p>Free play active — construct and expand without mission constraints.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Tools & News */}
      <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-end pointer-events-auto mt-auto gap-3 w-full max-w-full">
        
        {/* Build Toolbar */}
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

        {/* City Feed (News) */}
        <div className="w-full md:w-96 h-36 sm:h-44 md:h-52 bg-slate-950/95 text-white rounded-2xl border border-slate-700/80 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden relative">
          <div className="bg-slate-900/90 px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-200 border-b border-slate-700 flex justify-between items-center">
            <span>City Feed</span>
            <span className={`w-2 h-2 rounded-full ${aiEnabled ? 'bg-rose-500 animate-pulse' : 'bg-slate-500'}`}></span>
          </div>
          
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_4px] opacity-25 z-20"></div>
          
          <div ref={newsRef} className="flex-1 overflow-y-auto p-3 space-y-2 text-xs sm:text-sm font-mono scroll-smooth mask-image-b z-10">
            {newsFeed.length === 0 && <div className="text-slate-500 italic text-center mt-8">No active news stream.</div>}
            {newsFeed.map((news) => (
              <div key={news.id} className={`
                border-l-3 pl-2.5 py-1.5 rounded-r-lg transition-all animate-fade-in leading-snug relative
                ${news.type === 'positive' ? 'border-emerald-500 text-emerald-200 bg-emerald-950/40' : ''}
                ${news.type === 'negative' ? 'border-rose-500 text-rose-200 bg-rose-950/40' : ''}
                ${news.type === 'neutral' ? 'border-sky-400 text-sky-100 bg-sky-950/40' : ''}
              `}>
                <span className="opacity-60 text-[10px] absolute top-1 right-1.5">{new Date(Number(news.id.split('.')[0])).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                {news.text}
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Credits */}
      <div className="absolute bottom-1 right-3 text-xs text-white/40 font-mono text-right pointer-events-auto hover:text-white/80 transition-colors">
        <a href="https://x.com/ammaar" target="_blank" rel="noreferrer">Created by @ammaar</a>
      </div>
    </div>
  );
};

export default UIOverlay;
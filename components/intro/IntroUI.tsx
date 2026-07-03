/**
 * Copyright (c) 2026 ANM Digital Labs.
 * All Rights Reserved.
 */
import React from 'react';
import { Shield, Play, SkipForward, ArrowRight } from 'lucide-react';
import { soundManager } from '../../services/soundManager';
import { BrandLogo } from '../BrandLogo';

interface IntroUIProps {
  onContinueGame: () => void;
  onPlayIntroduction: () => void;
  onSkipIntroduction: () => void;
  hasSave?: boolean;
  savePreview?: { level: number; era: number; xp: number; nextLevelXp: number; name: string } | null;
  aiEnabled: boolean;
  onToggleAi: (enabled: boolean) => void;
  onOpenLegal: () => void;
  onStartDemo: () => void;
}

export const IntroUI: React.FC<IntroUIProps> = ({
  onContinueGame,
  onPlayIntroduction,
  onSkipIntroduction,
  hasSave = false,
  savePreview = null,
  aiEnabled,
  onToggleAi,
  onOpenLegal,
  onStartDemo,
}) => {
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Spacebar' || event.key === 'Enter') {
        event.preventDefault();
        soundManager.playClick();
        onSkipIntroduction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onSkipIntroduction]);

  return (
    <div 
      onClick={() => {
        soundManager.playClick();
        onSkipIntroduction();
      }}
      className="absolute inset-0 flex flex-col items-center justify-center z-50 text-white font-sans p-4 sm:p-6 bg-black/40 backdrop-blur-md transition-all duration-1000"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="max-w-md w-full max-h-[calc(100vh-2rem)] bg-[#0f172a]/95 rounded-2xl border border-slate-700 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col animate-fade-in"
      >
        
        {/* Decorative background glows */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/25 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Header section */}
        <div className="relative z-10 flex flex-col items-center px-6 sm:px-8 pt-6 sm:pt-8 pb-3 border-b border-slate-800/50 shrink-0">
          <BrandLogo className="w-40 sm:w-48 h-auto mb-2" />
          <p className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest text-center">
            City Builder • Redesigned Intro Screen
          </p>
        </div>

        {/* Body (Scrollable content) */}
        <div className="relative z-10 flex-1 overflow-y-auto px-6 sm:px-8 py-4 space-y-4 no-scrollbar">
          
          {/* Welcome back save details if available */}
          {hasSave && savePreview && (
            <div className="bg-slate-800/40 rounded-xl border border-slate-700/40 p-3 sm:p-4 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-black text-slate-300">Welcome Back</span>
                <span className="text-[10px] bg-cyan-950/80 border border-cyan-800/50 text-cyan-300 px-2 py-0.5 rounded font-extrabold">
                  {savePreview.name || 'AtherionHQ'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="flex flex-col bg-slate-950/40 p-2 rounded border border-slate-800/50">
                  <span className="text-slate-500 font-bold">ERA</span>
                  <span className="text-amber-400 font-black">{savePreview.era}</span>
                </div>
                <div className="flex flex-col bg-slate-950/40 p-2 rounded border border-slate-800/50">
                  <span className="text-slate-500 font-bold">LEVEL</span>
                  <span className="text-white font-black">{savePreview.level}</span>
                </div>
              </div>
            </div>
          )}

          {/* AI Advisor Checkbox */}
          <div className="bg-slate-800/30 p-3.5 rounded-xl border border-slate-700/30 hover:border-slate-700/50 transition-all shadow-inner">
            <label className="flex items-center justify-between cursor-pointer group">
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-xs sm:text-sm text-slate-200 group-hover:text-white transition-colors flex items-center gap-1.5">
                  AI City Advisor
                  {aiEnabled && <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>}
                </span>
                <span className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors">
                  Enable dynamic quests & news events
                </span>
              </div>
              <div className="relative flex-shrink-0 ml-4">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={aiEnabled}
                  onChange={(e) => onToggleAi(e.target.checked)}
                />
                <div className="w-9 h-5 bg-slate-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-cyan-500/40 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-600 peer-checked:after:bg-white"></div>
              </div>
            </label>
          </div>

          {/* Primary Action Buttons: Continue, Skip, Play Intro */}
          <div className="flex flex-col gap-3 pt-2">
            
            {/* 1. Continue Game Button */}
            <button 
              onClick={() => {
                soundManager.playClick();
                onContinueGame();
              }}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-950/30 border border-emerald-500/30 transform transition-all hover:scale-[1.02] active:scale-[0.98] text-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>💾</span> Continue Game
            </button>

            {/* 2. Skip Introduction Button */}
            <button 
              onClick={() => {
                soundManager.playClick();
                onSkipIntroduction();
              }}
              className="w-full py-2.5 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-650 hover:to-slate-750 text-slate-200 font-bold rounded-xl border border-slate-600/50 shadow transition-all hover:scale-[1.01] active:scale-[0.99] text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5 text-slate-400" />
              Skip Introduction
            </button>

            {/* 3. Play Introduction Button */}
            <button 
              onClick={() => {
                soundManager.playClick();
                onPlayIntroduction();
              }}
              className="w-full py-2.5 bg-slate-900/60 hover:bg-slate-800/80 text-cyan-400 hover:text-cyan-300 font-extrabold rounded-xl border border-cyan-800/50 hover:border-cyan-500/80 transition-all hover:scale-[1.01] active:scale-[0.99] text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              Play Introduction
            </button>
            
          </div>

        </div>

        {/* Footer actions: Demo showcase + Legal info */}
        <div className="relative z-10 px-6 sm:px-8 pb-6 sm:pb-8 pt-3 border-t border-slate-800/50 shrink-0 flex flex-col gap-3">
          
          <button 
            onClick={() => {
              soundManager.playClick();
              onStartDemo();
            }}
            className="w-full py-2 bg-gradient-to-r from-amber-600/20 to-yellow-600/20 hover:from-amber-600/30 hover:to-yellow-600/30 text-amber-300 hover:text-amber-200 font-extrabold rounded-xl border border-amber-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] text-xs tracking-wide cursor-pointer"
          >
            🚀 Demo Game (Showcase)
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onOpenLegal();
            }}
            className="w-full py-2 bg-slate-800/40 hover:bg-slate-800/60 text-slate-300 font-bold rounded-xl border border-slate-700/60 transition-all text-xs flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>About & Legal Center</span>
          </button>

          <div className="text-center text-[10px] font-mono text-slate-500 mt-2">
            Developed by ANM Digital Labs
          </div>
        </div>

      </div>
    </div>
  );
};

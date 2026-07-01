/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { LegalCenterModal } from './LegalCenterModal';

interface StartScreenProps {
  onStart: (aiEnabled: boolean) => void;
  onResume?: () => void;
  hasSave?: boolean;
  savePreview?: { level: number; era: number; xp: number; nextLevelXp: number; name: string } | null;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, onResume, hasSave = false, savePreview = null }) => {
  const [aiEnabled, setAiEnabled] = useState(true);
  const [legalModalOpen, setLegalModalOpen] = useState(false);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-50 text-white font-sans p-6 bg-black/30 backdrop-blur-sm transition-all duration-1000">
      <div className="max-w-md w-full bg-slate-900/90 p-8 rounded-2xl border border-slate-700 shadow-2xl backdrop-blur-xl relative overflow-hidden animate-fade-in">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10">
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-br from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent tracking-tight">
              AtherionHQ
            </h1>
            <p className="text-slate-400 mb-8 text-xs font-bold uppercase tracking-widest">
              City Builder • ANM Digital Labs
            </p>

            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 mb-6 hover:border-slate-600 transition-colors shadow-inner">
            <label className="flex items-center justify-between cursor-pointer group">
                <div className="flex flex-col gap-1">
                <span className="font-bold text-base text-slate-200 group-hover:text-white transition-colors flex items-center gap-2">
                    AI City Advisor
                    {aiEnabled && <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>}
                </span>
                <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                    Enable dynamic quests & news events
                </span>
                </div>
                
                <div className="relative flex-shrink-0 ml-4">
                <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={aiEnabled}
                    onChange={(e) => setAiEnabled(e.target.checked)}
                />
                <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-cyan-500/40 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600 peer-checked:after:bg-white"></div>
                </div>
            </label>
            </div>

            {hasSave && onResume && (
              <div className="bg-slate-800/80 rounded-xl border border-slate-700/80 p-4 mb-4 flex flex-col gap-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-black text-white">Welcome Back</span>
                  <span className="text-xs bg-cyan-900 text-cyan-300 px-2 py-0.5 rounded font-bold">{savePreview?.name || 'AtherionHQ'}</span>
                </div>
                {savePreview && (
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                    <div className="flex flex-col bg-slate-900 p-2 rounded">
                      <span className="text-slate-500 font-bold">ERA</span>
                      <span className="text-amber-400 font-black">{savePreview.era}</span>
                    </div>
                    <div className="flex flex-col bg-slate-900 p-2 rounded">
                      <span className="text-slate-500 font-bold">LEVEL</span>
                      <span className="text-white font-black">{savePreview.level}</span>
                    </div>
                    <div className="col-span-2 flex flex-col bg-slate-900 p-2 rounded">
                      <span className="flex justify-between font-bold">
                        <span className="text-slate-500">XP</span>
                        <span className="text-cyan-400">{savePreview.xp} / {savePreview.nextLevelXp}</span>
                      </span>
                    </div>
                  </div>
                )}
                <button 
                  onClick={onResume}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-lg shadow-lg shadow-emerald-950/40 transform transition-all hover:scale-[1.02] active:scale-[0.98] text-sm tracking-wide flex items-center justify-center gap-2 border border-emerald-400/30"
                >
                  <span>💾</span> Continue City
                </button>
              </div>
            )}

            <button 
              onClick={() => onStart(aiEnabled)}
              className={`w-full py-4 mb-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-900/20 transform transition-all hover:scale-[1.02] active:scale-[0.98] text-lg tracking-wide ${hasSave ? 'opacity-85 text-base border border-slate-700 hover:opacity-100' : ''}`}
            >
              {hasSave ? 'Start New City' : 'Start Building'}
            </button>

            <button
              onClick={() => setLegalModalOpen(true)}
              className="w-full py-2.5 bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 font-bold rounded-xl border border-slate-700/80 transition-all text-xs flex items-center justify-center space-x-2 active:scale-95"
            >
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>About & Legal Center</span>
            </button>

            <div className="mt-6 text-center">
                <a 
                    href="https://autherion.xyz" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-cyan-400 transition-colors font-mono group"
                >
                    <span>Developed by</span>
                    <span className="font-bold group-hover:underline decoration-cyan-500/50 underline-offset-2">ANM Digital Labs</span>
                </a>
            </div>
        </div>
      </div>

      <LegalCenterModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab="about"
      />
    </div>
  );
};

export default StartScreen;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { progressionService } from '../../services/progression';
import { PROGRESSION_CONFIG } from '../../config/progression/progression.config';

export const LevelUpPopup: React.FC = () => {
  const [show, setShow] = useState(false);
  const [levelData, setLevelData] = useState<{ oldLevel: number; newLevel: number } | null>(null);

  useEffect(() => {
    const handleLevelUp = (data: { oldLevel: number; newLevel: number }) => {
      setLevelData(data);
      setShow(true);
      // Auto-hide after 6 seconds if user doesn't click
      setTimeout(() => setShow(false), 6000);
    };
    progressionService.on('LEVEL_UP', handleLevelUp);
    return () => progressionService.off('LEVEL_UP', handleLevelUp);
  }, []);

  if (!show || !levelData) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-gradient-to-b from-[#0f172a] to-[#020617] border border-cyan-500/50 rounded-2xl p-8 shadow-[0_0_50px_rgba(34,211,238,0.2)] flex flex-col items-center max-w-sm w-full animate-in zoom-in-90 duration-500">
        
        <div className="text-6xl mb-4 animate-bounce">⭐</div>
        
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-widest text-center">
          Level Up!
        </h2>
        
        <div className="flex items-center gap-4 my-6 text-white text-5xl font-mono font-black">
          <span className="text-slate-500">{levelData.oldLevel}</span>
          <span className="text-cyan-400 text-3xl">→</span>
          <span className="text-emerald-400 scale-110">{levelData.newLevel}</span>
        </div>

        <p className="text-slate-400 text-center text-sm mb-8 font-medium">
          You've unlocked new content. Check the Library for details!
        </p>

        <button 
          onClick={() => setShow(false)}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-cyan-900/50 active:scale-95"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

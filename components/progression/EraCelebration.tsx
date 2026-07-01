/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { progressionService } from '../../services/progression';
import { PROGRESSION_CONFIG } from '../../config/progression/progression.config';

export const EraCelebration: React.FC = () => {
  const [show, setShow] = useState(false);
  const [eraData, setEraData] = useState<{ oldEra: number; newEra: number } | null>(null);

  useEffect(() => {
    const handleEraComplete = (data: { oldEra: number; newEra: number }) => {
      setEraData(data);
      setShow(true);
    };
    progressionService.on('ERA_COMPLETE', handleEraComplete);
    return () => progressionService.off('ERA_COMPLETE', handleEraComplete);
  }, []);

  if (!show || !eraData) return null;

  const eraConfig = PROGRESSION_CONFIG.ERAS[eraData.newEra];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center pointer-events-auto bg-[#020617]/90 backdrop-blur-lg animate-in fade-in duration-700">
      {/* Fake Confetti Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.2),transparent_70%)]"></div>
      
      <div className="flex flex-col items-center max-w-2xl w-full px-8 animate-in slide-in-from-bottom-16 zoom-in-95 duration-1000 delay-150">
        <span className="text-amber-400 font-extrabold tracking-[0.5em] text-sm uppercase mb-4 opacity-80">
          Era Complete
        </span>
        
        <h1 className="text-5xl md:text-7xl font-black text-white text-center uppercase tracking-tight mb-6 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
          Entering <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">
            {eraConfig?.name || `Era ${eraData.newEra}`}
          </span>
        </h1>
        
        <p className="text-slate-300 text-center text-lg md:text-xl font-medium max-w-lg mb-12 italic opacity-80">
          "{eraConfig?.description}"
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-12">
          {['Buildings', 'Decorations', 'Features', 'Rewards'].map((item, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2">
              <span className="text-2xl text-cyan-400">✨</span>
              <span className="text-xs font-bold text-slate-300 uppercase">{item}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={() => setShow(false)}
          className="px-12 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-lg uppercase tracking-wider rounded-full shadow-[0_0_40px_rgba(245,158,11,0.4)] transition-all hover:scale-105 active:scale-95 border border-amber-400/50"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

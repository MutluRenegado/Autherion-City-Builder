import React, { useEffect, useState } from 'react';
import { storytellerService } from '../../engine/storyteller/StorytellerService';
import { StoryDialogue } from '../../engine/storyteller/types';

export const DialogueOverlay: React.FC = () => {
  const [dialogue, setDialogue] = useState<StoryDialogue | null>(null);

  useEffect(() => {
    const unsub = storytellerService.dialogueManager.subscribe((d) => {
      if (d && storytellerService.sequenceManager.getActiveSequence()?.isCinematic) {
        // Cinematics are handled by CinematicOverlay
        setDialogue(null);
      } else {
        setDialogue(d);
      }
    });
    return unsub;
  }, []);

  if (!dialogue) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9000] w-[400px] bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto animate-slide-up">
      <div className="flex bg-slate-800/50 border-b border-slate-700/50 p-4 pb-3 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden flex items-center justify-center shadow-inner">
            {/* Portrait placeholder */}
            <span className="text-emerald-400 font-bold">{dialogue.speaker[0]}</span>
          </div>
          <div>
            <div className="text-emerald-400 font-bold text-sm tracking-wide">{dialogue.speaker}</div>
            <div className="text-slate-500 text-[10px] uppercase tracking-widest">Advisor</div>
          </div>
        </div>
        <button 
          onClick={() => storytellerService.sequenceManager.advance()} 
          className="text-slate-500 hover:text-slate-300 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="p-5 text-sm text-slate-300 leading-relaxed font-serif">
        "{dialogue.fallbackText}"
      </div>
      
      <div className="px-5 pb-4 flex justify-end">
        <button 
          onClick={() => storytellerService.sequenceManager.advance()}
          className="text-xs uppercase tracking-wider text-slate-400 hover:text-emerald-400 transition-colors"
        >
          Continue &rarr;
        </button>
      </div>
    </div>
  );
};

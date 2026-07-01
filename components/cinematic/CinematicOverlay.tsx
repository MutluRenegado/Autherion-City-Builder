import React, { useEffect, useState, useRef } from 'react';
import { eventBus } from '../../engine/events/EventBus';
import { storytellerService } from '../../engine/storyteller/StorytellerService';
import { StorySequence, StoryDialogue } from '../../engine/storyteller/types';

export const CinematicOverlay: React.FC = () => {
  const [active, setActive] = useState(false);
  const [dialogue, setDialogue] = useState<StoryDialogue | null>(null);
  const [phase, setPhase] = useState<'fade_in' | 'text' | 'ember' | 'phoenix' | 'kaelion_appear' | 'kaelion_speak' | 'fade_out'>('fade_in');

  useEffect(() => {
    const startSub = eventBus.on('STORYTELLER_CINEMATIC_START', () => {
      setActive(true);
      setPhase('fade_in');
      setTimeout(() => setPhase('text'), 3000); // Sequence 1: Fade from black
    });

    const endSub = eventBus.on('STORYTELLER_CINEMATIC_END', () => {
      setPhase('fade_out');
      setTimeout(() => setActive(false), 4000); // Sequence 10: Fade out
    });

    const diagSub = storytellerService.dialogueManager.subscribe((d) => {
      setDialogue(d);
      if (d) {
        if (d.speaker === 'System') setPhase('text');
        if (d.speaker === 'Kaelion') setPhase('kaelion_speak');
      }
    });

    return () => {
      startSub();
      endSub();
      diagSub();
    };
  }, []);

  const handleNext = () => {
    storytellerService.sequenceManager.advance();
  };

  const handleSkip = () => {
    storytellerService.sequenceManager.skipSequence();
    eventBus.emit('STORYTELLER_CINEMATIC_END');
  };

  if (!active) return null;

  return (
    <div className={`fixed inset-0 z-[9999] pointer-events-auto transition-opacity duration-[4000ms] ${phase === 'fade_out' ? 'opacity-0' : 'opacity-100'} bg-black flex flex-col items-center justify-center overflow-hidden`}>
      
      {/* Background Ambience (Sequence 2) */}
      <div className="absolute inset-0 bg-slate-950 opacity-80" />
      
      {/* Text Sequences (Sequence 2, 3) */}
      {phase === 'text' && dialogue && dialogue.speaker === 'System' && (
        <div className="relative z-10 max-w-3xl text-center px-8 animate-fade-in-slow">
          <h1 className="text-3xl md:text-5xl font-serif text-slate-200 tracking-widest leading-relaxed">
            {dialogue.fallbackText}
          </h1>
          
          <div className="mt-12 flex items-center justify-center gap-6 opacity-0 animate-fade-in-delayed">
            <button onClick={handleNext} className="text-slate-400 hover:text-white uppercase tracking-[0.2em] text-sm transition-colors">Continue</button>
            <button onClick={handleSkip} className="text-slate-600 hover:text-slate-400 uppercase tracking-[0.2em] text-xs transition-colors">Skip</button>
          </div>
        </div>
      )}

      {/* Kaelion Sequences (Sequence 6, 7, 8, 9) */}
      {phase === 'kaelion_speak' && dialogue && dialogue.speaker === 'Kaelion' && (
        <div className="relative z-10 w-full max-w-5xl h-full flex flex-col justify-end pb-24 px-8">
          
          {/* Subtle Phoenix / Ember visuals could go here (CSS particles or glowing divs) */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full blur-[10px] animate-pulse" />
          
          <div className="animate-fade-in-slow border-t border-slate-800/50 pt-8 mt-auto max-w-3xl">
            <h2 className="text-emerald-400/80 font-serif text-lg tracking-widest mb-1">KAELION</h2>
            <h3 className="text-slate-500 text-xs uppercase tracking-[0.3em] mb-6">The First Mayor</h3>
            
            <p className="text-2xl md:text-4xl font-serif text-slate-200 tracking-wide leading-relaxed">
              "{dialogue.fallbackText}"
            </p>
            
            <div className="mt-12 flex items-center gap-6 opacity-0 animate-fade-in-delayed">
              <button onClick={handleNext} className="text-slate-400 hover:text-white uppercase tracking-[0.2em] text-sm transition-colors border border-slate-700/50 hover:border-slate-500 px-6 py-2 rounded">Continue</button>
              <button onClick={handleSkip} className="text-slate-600 hover:text-slate-400 uppercase tracking-[0.2em] text-xs transition-colors">Skip</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { eventBus } from '../../engine/events/EventBus';
import { storytellerService } from '../../engine/storyteller/StorytellerService';
import { StoryDialogue } from '../../engine/storyteller/types';
import { engine } from '../../engine/EngineCore';
import { musicDirector } from '../../engine/subsystems/music/MusicDirector';
import { MusicPriority } from '../../engine/subsystems/music/MusicPriority';
import { cinematicThemeManager, CINEMATIC_CONFIG } from './CinematicThemes';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
}

export const CinematicOverlay: React.FC = () => {
  const [active, setActive] = useState(false);
  const [dialogue, setDialogue] = useState<StoryDialogue | null>(null);
  const [phase, setPhase] = useState<'fade_in' | 'text' | 'kaelion_speak' | 'fade_out'>('fade_in');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasPrevious, setHasPrevious] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const speed = cinematicThemeManager.getPlaybackSpeed();
  const activeTheme = cinematicThemeManager.getActiveTheme();

  useEffect(() => {
    const startSub = eventBus.on('STORYTELLER_CINEMATIC_START', () => {
      setActive(true);
      setPhase('fade_in');
      const startSpeed = cinematicThemeManager.getPlaybackSpeed();
      setTimeout(() => {
        setPhase('text');
      }, 3000 / startSpeed);
    });

    const endSub = eventBus.on('STORYTELLER_CINEMATIC_END', () => {
      setPhase('fade_out');
      const endSpeed = cinematicThemeManager.getPlaybackSpeed();
      setTimeout(() => {
        setActive(false);
        engine.audioEngine.crossfade('gameplay');
      }, 4000 / endSpeed);
    });

    const diagSub = storytellerService.dialogueManager.subscribe((d) => {
      const idx = storytellerService.sequenceManager.getCurrentIndex();
      setDialogue(d);
      setCurrentIndex(idx);
      setHasPrevious(idx > 0);
      
      if (d) {
        setPhase(prev => {
          if (prev === 'fade_in') return 'fade_in';
          return d.speaker === 'System' ? 'text' : 'kaelion_speak';
        });

        // Scale music transition duration proportionally based on speed
        const currentSpeed = cinematicThemeManager.getPlaybackSpeed();
        if (d.ambientMusic) {
          musicDirector.transition({
            emotion: d.ambientMusic,
            intensity: d.musicIntensity !== undefined ? d.musicIntensity : 1.0,
            duration: (d.musicFade !== undefined ? d.musicFade : 2000) / currentSpeed,
            priority: MusicPriority.Storyteller,
            requesterId: 'cinematic_overlay'
          });
        }
      }
    });

    return () => {
      startSub();
      endSub();
      diagSub();
    };
  }, []);

  // Keyboard Event Listener
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (dialogue?.duration && (dialogue?.id === 'OP_6' || dialogue?.id === 'OP_7' || dialogue?.id === 'OP_9' || dialogue?.id === 'OP_11')) {
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
      } else if (e.key === 'ArrowLeft' && hasPrevious) {
        e.preventDefault();
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, dialogue, hasPrevious]);

  // Particle and background animation system
  useEffect(() => {
    if (!active || !canvasRef.current) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const theme = dialogue?.backgroundImage || 'black';
    particlesRef.current = [];
    const particles = particlesRef.current;
    
    const activeTheme = cinematicThemeManager.getActiveTheme();

    if (theme === 'mountain_peaks' || theme === 'summit_stars') {
      const count = activeTheme.particleCount;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.7,
          size: Math.random() * (activeTheme.particleSizeMax - activeTheme.particleSizeMin) + activeTheme.particleSizeMin,
          speedY: Math.random() * (activeTheme.particleSpeedYMax - activeTheme.particleSpeedYMin) + activeTheme.particleSpeedYMin,
          speedX: Math.random() * (activeTheme.particleSpeedXMax - activeTheme.particleSpeedXMin) + activeTheme.particleSpeedXMin,
          opacity: Math.random(),
          color: activeTheme.particleColor
        });
      }
    } else if (theme === 'legend_returns' || theme === 'silence_rises') {
      for (let i = 0; i < 100; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + Math.random() * 100,
          size: Math.random() * 3 + 1,
          speedY: -(Math.random() * 2 + 1),
          speedX: Math.random() * 1 - 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          color: `hsl(${Math.random() * 30 + 10}, 100%, 55%)`
        });
      }
    } else if (theme === 'kaelion_appear' || theme === 'kaelion_speak' || theme === 'forgotten_nest') {
      const color = theme === 'forgotten_nest' ? 'hsl(45, 100%, 60%)' : activeTheme.particleColor;
      const count = theme === 'forgotten_nest' ? 80 : activeTheme.particleCount;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * (activeTheme.particleSizeMax - activeTheme.particleSizeMin) + activeTheme.particleSizeMin,
          speedY: Math.random() * (activeTheme.particleSpeedYMax - activeTheme.particleSpeedYMin) + activeTheme.particleSpeedYMin,
          speedX: Math.random() * (activeTheme.particleSpeedXMax - activeTheme.particleSpeedXMin) + activeTheme.particleSpeedXMin,
          opacity: Math.random() * 0.6 + 0.1,
          color
        });
      }
    }

    const clouds = [
      { x: canvas.width * 0.1, y: canvas.height * 0.3, r: 250, vx: 0.12 },
      { x: canvas.width * 0.6, y: canvas.height * 0.2, r: 350, vx: 0.08 },
      { x: canvas.width * 0.3, y: canvas.height * 0.7, r: 300, vx: 0.15 }
    ];

    let frame = 0;
    let lastDialogueId = dialogue?.id;
    let prevTheme = 'black';
    let themeBlend = 1.0;

    const animate = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const currentTheme = dialogue?.backgroundImage || 'black';
      
      const loopSpeed = cinematicThemeManager.getPlaybackSpeed();

      if (dialogue?.id !== lastDialogueId) {
        prevTheme = lastDialogueId ? (storytellerService.sequenceManager.activeSequence?.dialogues.find(d => d.id === lastDialogueId)?.backgroundImage || 'black') : 'black';
        lastDialogueId = dialogue?.id;
        themeBlend = 0.0;
      }

      if (themeBlend < 1.0) {
        themeBlend = Math.min(1.0, themeBlend + 0.02 * loopSpeed);
      }

      const drawThemeBackground = (themeName: string, alpha: number) => {
        ctx.globalAlpha = alpha;
        
        if (themeName === 'mountain_peaks') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, activeTheme.skyGradientStart);
          grad.addColorStop(0.5, activeTheme.skyGradientMiddle);
          grad.addColorStop(1, activeTheme.skyGradientEnd);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (themeName === 'forgotten_nest') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, activeTheme.skyGradientStart);
          grad.addColorStop(0.6, activeTheme.skyGradientMiddle);
          grad.addColorStop(1, '#1c1917');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const spot = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 50, canvas.width/2, canvas.height/2, 350);
          spot.addColorStop(0, activeTheme.spotlightGlow);
          spot.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = spot;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (themeName === 'summit_stars') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, '#020205');
          grad.addColorStop(1, activeTheme.skyGradientEnd);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (themeName === 'ancient_throne') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, activeTheme.skyGradientStart);
          grad.addColorStop(0.7, '#070a13');
          grad.addColorStop(1, activeTheme.skyGradientStart);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (themeName === 'legend_returns' || themeName === 'silence_rises') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, '#020205');
          grad.addColorStop(0.6, '#0c0702');
          grad.addColorStop(1, '#1c0a00');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else if (themeName === 'kaelion_appear' || themeName === 'kaelion_speak') {
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, activeTheme.skyGradientStart);
          grad.addColorStop(0.7, activeTheme.skyGradientMiddle);
          grad.addColorStop(1, activeTheme.skyGradientStart);
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.globalAlpha = 1.0;
      };

      if (themeBlend < 1.0) {
        drawThemeBackground(prevTheme, 1.0 - themeBlend);
        drawThemeBackground(currentTheme, themeBlend);
      } else {
        drawThemeBackground(currentTheme, 1.0);
      }

      if (currentTheme === 'mountain_peaks') {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        ctx.lineTo(canvas.width * 0.15, canvas.height * 0.65);
        ctx.lineTo(canvas.width * 0.3, canvas.height * 0.8);
        ctx.lineTo(canvas.width * 0.5, canvas.height * 0.5);
        ctx.lineTo(canvas.width * 0.65, canvas.height * 0.75);
        ctx.lineTo(canvas.width * 0.8, canvas.height * 0.58);
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = '#060814';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        ctx.lineTo(canvas.width * 0.25, canvas.height * 0.75);
        ctx.lineTo(canvas.width * 0.45, canvas.height * 0.82);
        ctx.lineTo(canvas.width * 0.75, canvas.height * 0.72);
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = '#0c0d20';
        ctx.fill();
      }

      if (currentTheme === 'mountain_peaks' || currentTheme === 'forgotten_nest' || currentTheme === 'summit_stars' || currentTheme === 'ancient_throne' || currentTheme === 'legend_returns') {
        clouds.forEach(c => {
          c.x += c.vx * loopSpeed;
          if (c.x - c.r > canvas.width) {
            c.x = -c.r;
          }
          const fogGrad = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.r);
          let fogColor = '255, 255, 255';
          if (currentTheme === 'legend_returns') fogColor = '220, 100, 30';
          if (currentTheme === 'mountain_peaks') fogColor = '100, 110, 150';
          
          fogGrad.addColorStop(0, `rgba(${fogColor}, 0.04)`);
          fogGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = fogGrad;
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (currentTheme === 'kaelion_appear' || currentTheme === 'kaelion_speak' || currentTheme === 'ancient_throne') {
        const rayCount = 3;
        for (let r = 0; r < rayCount; r++) {
          const angle = Math.sin((frame * loopSpeed) * 0.005 + r * 1.5) * 8;
          const startX = (canvas.width * 0.2) + (r * canvas.width * 0.3);
          const startY = 0;
          const endX = startX + angle * 30;
          const endY = canvas.height;

          ctx.beginPath();
          ctx.moveTo(startX - 60, startY);
          ctx.lineTo(startX + 60, startY);
          ctx.lineTo(endX + 180, endY);
          ctx.lineTo(endX - 180, endY);
          ctx.closePath();

          const lightGrad = ctx.createLinearGradient(startX, startY, endX, endY);
          lightGrad.addColorStop(0, activeTheme.spotlightColor);
          lightGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = lightGrad;
          ctx.fill();
        }
      }

      if (currentTheme === 'kaelion_appear' || currentTheme === 'kaelion_speak') {
        const timeFactor = (frame * loopSpeed) * 0.01;
        for (let i = 0; i < 3; i++) {
          const glowX = canvas.width / 2 + Math.sin(timeFactor + i * 2) * 80;
          const glowY = canvas.height / 2.5 + Math.cos(timeFactor * 0.8 + i * 1.5) * 50;
          const glowR = 180 + Math.sin(timeFactor * 1.2 + i) * 30;
          
          const presenceGrad = ctx.createRadialGradient(glowX, glowY, 5, glowX, glowY, glowR);
          presenceGrad.addColorStop(0, activeTheme.spotlightGlow);
          presenceGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.01)');
          presenceGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          
          ctx.fillStyle = presenceGrad;
          ctx.beginPath();
          ctx.arc(glowX, glowY, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        if (currentTheme === 'mountain_peaks' || currentTheme === 'summit_stars') {
          p.opacity += (Math.random() * 0.05 - 0.025) * loopSpeed;
          if (p.opacity < 0.1) p.opacity = 0.1;
          if (p.opacity > 1) p.opacity = 1;
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        } else {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
        }
        
        ctx.fill();
        ctx.globalAlpha = 1.0;

        p.y += p.speedY * loopSpeed;
        p.x += p.speedX * loopSpeed;

        if (p.y < 0 || p.y > canvas.height + 100) {
          p.y = currentTheme === 'legend_returns' || currentTheme === 'silence_rises' 
            ? canvas.height + 10 
            : Math.random() * canvas.height;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [active, dialogue]);

  const handleNext = () => {
    storytellerService.sequenceManager.advance();
  };

  const handlePrevious = () => {
    storytellerService.sequenceManager.previous();
  };

  const handleSkip = () => {
    storytellerService.sequenceManager.skipSequence();
    eventBus.emit('STORYTELLER_CINEMATIC_END');
  };

  // Auto-advance dialogues if a duration is specified (scaled by speed with a safe reading speed minimum)
  useEffect(() => {
    if (active && dialogue) {
      const currentSpeed = cinematicThemeManager.getPlaybackSpeed();
      const isDemo = currentSpeed > 1.0;

      let baseDuration = dialogue.duration;
      if (baseDuration === undefined) {
        if (isDemo) {
          // Calculate text duration based on reading speed
          const text = dialogue.fallbackText || '';
          const wordCount = text.split(/\s+/).filter(Boolean).length;
          baseDuration = Math.max(3000, CINEMATIC_CONFIG.DEFAULT_BASE_BUFFER + wordCount * CINEMATIC_CONFIG.DEFAULT_BASE_WORD_DELAY);
        } else {
          // Normal mode does not auto-advance dialogues with no duration
          return;
        }
      }

      let scaledDuration = baseDuration / currentSpeed;

      // Enforce minimum display duration for readable subtitles
      const hasText = dialogue.fallbackText && dialogue.fallbackText.trim().length > 0;
      const minDuration = hasText ? CINEMATIC_CONFIG.MIN_TEXT_DURATION : CINEMATIC_CONFIG.MIN_NO_TEXT_DURATION;

      if (scaledDuration < minDuration) {
        scaledDuration = minDuration;
      }

      const timer = setTimeout(() => {
        handleNext();
      }, scaledDuration);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [active, dialogue, currentIndex]);

  const handleContainerClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    if (dialogue?.duration && (dialogue?.id === 'OP_6' || dialogue?.id === 'OP_7' || dialogue?.id === 'OP_9' || dialogue?.id === 'OP_11')) {
      return;
    }
    handleNext();
  };

  if (!active) return null;

  // Determine transition animations based on transitionEffect parameter
  const getTransitionClass = () => {
    if (!dialogue) return 'animate-fade-in-slow';
    switch (dialogue.transitionEffect) {
      case 'fade':
        return 'animate-fade-in-slow';
      case 'crossfade':
        return 'animate-crossfade';
      case 'slide':
        return 'animate-slide-in-right';
      default:
        return 'animate-fade-in-slow';
    }
  };

  // Determine camera move class based on cameraMovement parameter
  const getCameraMoveClass = () => {
    if (!dialogue) return '';
    switch (dialogue.cameraMovement) {
      case 'zoom-in':
        return 'scale-110';
      case 'zoom-out':
        return 'scale-100 scale-out-init';
      case 'pan-left':
        return 'translate-x-[-3%] scale-105';
      case 'pan-right':
        return 'translate-x-[3%] scale-105';
      case 'orbit':
        return 'rotate-1 scale-105';
      default:
        return '';
    }
  };

  const getCameraMoveStyle = () => {
    if (!dialogue) return {};
    const baseDuration = (dialogue.cameraMovement === 'orbit') ? 8000 : 6000;
    const currentSpeed = cinematicThemeManager.getPlaybackSpeed();
    return {
      transitionDuration: `${baseDuration / currentSpeed}ms`,
      transitionProperty: 'transform',
      transitionTimingFunction: 'ease-out'
    };
  };

  return (
    <div 
      onClick={handleContainerClick} 
      className={`fixed inset-0 z-[9999] pointer-events-auto transition-opacity bg-black flex flex-col items-center justify-center overflow-hidden cursor-pointer`}
      style={{ transitionDuration: `${4000 / speed}ms` }}
    >
      
      {/* Background canvas for high-quality visual themes */}
      <div 
        className={`absolute inset-0 transition-transform ${getCameraMoveClass()}`}
        style={getCameraMoveStyle()}
      >
        <canvas ref={canvasRef} className="absolute inset-0 block" />
      </div>
      
      <div className="absolute inset-0 bg-[#020205] opacity-20 pointer-events-none" />

      {/* Persistent Top-Right Skip Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); handleSkip(); }} 
        className="absolute top-8 right-8 z-50 flex items-center gap-2 text-slate-450 hover:text-white uppercase tracking-[0.25em] text-[10px] font-black transition-all duration-300 hover:scale-105 active:scale-95 bg-slate-950/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-500/50 py-2.5 px-5 rounded-lg shadow-lg backdrop-blur cursor-pointer select-none"
      >
        Skip
      </button>

      {/* Decorative Overlays (only in Game theme) */}
      {activeTheme.showDecorativeOverlay && (
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />
      )}

      {/* Text Sequences (System narration) */}
      {phase === 'text' && dialogue && dialogue.speaker === 'System' && (
        <div key={dialogue.id} className={`relative z-10 max-w-3xl text-center px-8 flex flex-col items-center justify-center ${getTransitionClass()}`} style={{ animationDuration: `${2000 / speed}ms` }}>
          <h1 className="text-xl md:text-3xl font-serif text-slate-100 tracking-widest leading-relaxed font-semibold filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] whitespace-pre-line max-h-[50vh] overflow-y-auto no-scrollbar animate-fade-in-slow" style={{ animationDuration: `${2000 / speed}ms` }}>
            {dialogue.fallbackText}
          </h1>
          
          <div className="mt-14 flex items-center justify-center gap-8 opacity-0 animate-fade-in-delayed shrink-0" style={{ animationDuration: `${3500 / speed}ms` }}>
            {hasPrevious && (
              <button onClick={handlePrevious} className="text-slate-550 hover:text-white uppercase tracking-[0.2em] text-xs transition-colors py-2 px-4 hover:bg-slate-900/40 rounded-lg cursor-pointer">
                Previous
              </button>
            )}
            <button onClick={handleNext} className="text-slate-300 hover:text-white font-extrabold uppercase tracking-[0.2em] text-sm transition-colors py-2 px-6 hover:bg-slate-900/60 border border-slate-800 hover:border-slate-500 rounded-lg cursor-pointer shadow-lg shadow-black/40">
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Kaelion Advisor Dialogue Sequences (Invisible disembodied entity representation) */}
      {phase === 'kaelion_speak' && dialogue && dialogue.speaker === 'Kaelion' && (() => {
        return (
          <div key={dialogue.id} className={`relative z-10 w-full max-w-5xl h-full flex flex-col justify-end pb-24 px-8 ${getTransitionClass()}`} style={{ animationDuration: `${2000 / speed}ms` }}>
            
            <div className={`border-t border-slate-850 pt-8 mt-auto max-w-3xl filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] bg-gradient-to-b ${activeTheme.uiBgGradient} p-6 rounded-xl border border-slate-800/80`}>
              <div className="flex items-center gap-3.5 mb-2.5">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${activeTheme.uiAvatarBg} flex items-center justify-center font-bold text-white text-base shadow border`}>
                  ?
                </div>
                <div>
                  <h2 className={`${activeTheme.uiPrimaryColor} font-extrabold text-sm tracking-wider`}>MYSTERIOUS VOICE</h2>
                  <h3 className="text-slate-500 text-[10px] uppercase tracking-[0.25em] font-bold">Chronicles of Kaelion</h3>
                </div>
              </div>
              
              <p className="text-xl md:text-3xl font-serif text-slate-100 tracking-wide leading-relaxed font-medium whitespace-pre-line max-h-[40vh] overflow-y-auto no-scrollbar animate-fade-in-slow" style={{ animationDuration: `${2000 / speed}ms` }}>
                "{dialogue.fallbackText}"
              </p>
              
              <div className="mt-14 flex items-center gap-6 opacity-0 animate-fade-in-delayed" style={{ animationDuration: `${3500 / speed}ms` }}>
                {hasPrevious && (
                  <button onClick={handlePrevious} className="text-slate-400 hover:text-white uppercase tracking-[0.2em] text-xs transition-colors border border-slate-800 hover:border-slate-600 px-5 py-2.5 rounded-lg hover:bg-slate-900/40 cursor-pointer">
                    Previous
                  </button>
                )}
                <button onClick={handleNext} className={`text-slate-200 hover:text-white font-extrabold uppercase tracking-[0.2em] text-xs transition-colors border border-slate-700/80 px-7 py-2.5 rounded-lg bg-gradient-to-r from-slate-950/40 to-slate-900/40 shadow-lg shadow-black/40 cursor-pointer`}>
                  Continue
                </button>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
};

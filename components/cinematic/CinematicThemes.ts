import { DEMO_CONFIG } from '../../config/demoConfig';

export const PLAYBACK_MODES = {
  NORMAL: 1.0,
  DEMO: DEMO_CONFIG.playbackSpeedMultiplier,
};

export const CINEMATIC_CONFIG = {
  MIN_TEXT_DURATION: 1500,       // Minimum duration (ms) to keep subtitles readable
  MIN_NO_TEXT_DURATION: 500,     // Minimum duration (ms) for slides with no subtitles
  DEFAULT_BASE_WORD_DELAY: 300,   // Base reading speed delay per word (ms)
  DEFAULT_BASE_BUFFER: 1500,     // Base buffer time (ms) added to text duration calculation
};

export interface ThemeConfig {
  id: string;
  name: string;
  skyGradientStart: string;
  skyGradientMiddle: string;
  skyGradientEnd: string;
  spotlightColor: string;
  spotlightGlow: string;
  particleColor: string;
  particleCount: number;
  particleSizeMin: number;
  particleSizeMax: number;
  particleSpeedYMin: number;
  particleSpeedYMax: number;
  particleSpeedXMin: number;
  particleSpeedXMax: number;
  uiPrimaryColor: string;
  uiBgGradient: string;
  uiAvatarBg: string;
  showDecorativeOverlay: boolean;
}

export const CINEMATIC_THEMES: Record<string, ThemeConfig> = {
  game: {
    id: 'game',
    name: 'Game Theme',
    skyGradientStart: '#020617', // slate-950
    skyGradientMiddle: '#0f172a', // slate-900
    skyGradientEnd: '#1e1b4b', // indigo-950
    spotlightColor: 'rgba(16, 185, 129, 0.05)', // emerald green
    spotlightGlow: 'rgba(16, 185, 129, 0.15)',
    particleColor: 'hsl(145, 80%, 50%)', // emerald green
    particleCount: 80,
    particleSizeMin: 0.5,
    particleSizeMax: 3.0,
    particleSpeedYMin: -1.0,
    particleSpeedYMax: -0.2,
    particleSpeedXMin: -0.2,
    particleSpeedXMax: 0.2,
    uiPrimaryColor: 'text-emerald-400',
    uiBgGradient: 'from-slate-900/90 to-slate-950/90',
    uiAvatarBg: 'from-emerald-600 to-teal-700 border-emerald-400/20',
    showDecorativeOverlay: true
  },
  demo: {
    id: 'demo',
    name: 'Demo Theme',
    skyGradientStart: '#0f172a', // slate-900
    skyGradientMiddle: '#1e293b', // slate-800
    skyGradientEnd: '#0f172a', // slate-900
    spotlightColor: 'rgba(56, 189, 248, 0.08)', // sky blue
    spotlightGlow: 'rgba(56, 189, 248, 0.18)',
    particleColor: 'hsl(199, 89%, 48%)', // sky blue
    particleCount: 120,
    particleSizeMin: 1.0,
    particleSizeMax: 4.0,
    particleSpeedYMin: -1.5,
    particleSpeedYMax: -0.4,
    particleSpeedXMin: -0.3,
    particleSpeedXMax: 0.3,
    uiPrimaryColor: 'text-cyan-400',
    uiBgGradient: 'from-slate-950/95 to-cyan-950/20',
    uiAvatarBg: 'from-cyan-600 to-blue-700 border-cyan-400/20',
    showDecorativeOverlay: false
  }
};

class CinematicThemeManager {
  private activeThemeId = 'game';
  private currentMode: keyof typeof PLAYBACK_MODES = 'NORMAL';
  private playbackSpeed = 1.0;

  public getActiveTheme(): ThemeConfig {
    return CINEMATIC_THEMES[this.activeThemeId] || CINEMATIC_THEMES.game;
  }

  public setActiveTheme(themeId: string): void {
    if (CINEMATIC_THEMES[themeId]) {
      this.activeThemeId = themeId;
      console.log(`[CinematicThemeManager] Active theme changed to: ${themeId}`);
    }
  }

  public getPlaybackSpeed(): number {
    if (typeof window !== 'undefined' && ((window as any).isDemoMode === true || (window as any).isCinematicDemoSpeed === true)) {
      return PLAYBACK_MODES.DEMO;
    }
    return PLAYBACK_MODES[this.currentMode];
  }

  public setPlaybackMode(mode: keyof typeof PLAYBACK_MODES): void {
    if (PLAYBACK_MODES[mode] !== undefined) {
      this.currentMode = mode;
      console.log(`[CinematicThemeManager] Playback mode set to: ${mode} (${PLAYBACK_MODES[mode]}x)`);
    }
  }

  public setPlaybackSpeed(multiplier: number): void {
    this.playbackSpeed = multiplier;
    console.log(`[CinematicThemeManager] Playback speed set to: ${multiplier}x`);
  }
}

export const cinematicThemeManager = new CinematicThemeManager();

if (typeof window !== 'undefined') {
  (window as any).cinematicThemeManager = cinematicThemeManager;
}

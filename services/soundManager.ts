/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingType } from '../types';
import { MUSIC_CATALOG, SoundtrackEntry as TrackMetadata, resolveTrack } from '../engine/subsystems/AudioEngine';

export interface AudioSettings {
  muteAll: boolean;
  masterVolume: number; // 0 - 100
  muteMusic: boolean;
  musicVolume: number; // 0 - 100
  sfxEnabled: boolean;
  effectsVolume: number; // 0 - 100
  playbackMode: 'sequential' | 'shuffle' | 'loop';
}

export interface GameplayState {
  gameStarted: boolean;
  isCinematicActive: boolean;
  cinematicSpeaker: string | null;
  level: number;
  era: number;
  population: number;
  money: number;
  selectedTool: BuildingType;
  hasBlacksmith: boolean;
  isLibraryOrDashboardOpen: boolean;
}

const defaultSettings: AudioSettings = {
  muteAll: false,
  masterVolume: 80,
  muteMusic: false,
  musicVolume: 70,
  sfxEnabled: true,
  effectsVolume: 80,
  playbackMode: 'sequential'
};

const defaultGameplayState: GameplayState = {
  gameStarted: false,
  isCinematicActive: false,
  cinematicSpeaker: null,
  level: 1,
  era: 1,
  population: 0,
  money: 1000,
  selectedTool: BuildingType.None,
  hasBlacksmith: false,
  isLibraryOrDashboardOpen: false
};

class SoundManager {
  private settings: AudioSettings = { ...defaultSettings };
  private gameplayState: GameplayState = { ...defaultGameplayState };

  private activeTrackId: string | null = null;
  private previousTrackId: string | null = null;
  
  private currentAudio: HTMLAudioElement | null = null;
  private fadingAudio: HTMLAudioElement | null = null;

  private fadeInterval: any = null;
  private currentFadeProgress: number = 1.0;
  private fadingFadeProgress: number = 0.0;

  private audioContext: AudioContext | null = null;
  private subscribers: Set<() => void> = new Set();
  private autoplayBlocked: boolean = false;

  constructor() {
    this.loadSettings();
    this.setupAutoplayHandler();
    if (typeof window !== 'undefined') {
      (window as any).soundManager = this;
    }
  }

  private setupAutoplayHandler() {
    if (typeof window === 'undefined') return;
    const handler = () => {
      if (this.autoplayBlocked) {
        console.log('[SoundManager] User interacted. Attempting to play blocked music...');
        this.autoplayBlocked = false;
        if (this.currentAudio && this.currentAudio.paused && this.activeTrackId) {
          this.currentAudio.play().catch(e => console.log('[SoundManager] Autoplay play failed:', e));
        } else {
          this.evaluateAndPlayMusic();
        }
      }
      window.removeEventListener('click', handler);
      window.removeEventListener('keydown', handler);
    };
    window.addEventListener('click', handler);
    window.addEventListener('keydown', handler);
  }

  private loadSettings() {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem('skymetropolis_audio_settings');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('[SoundManager] Failed to load settings:', e);
    }
  }

  public saveSettings() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('skymetropolis_audio_settings', JSON.stringify(this.settings));
      this.updateVolume();
    } catch (e) {
      console.error('[SoundManager] Failed to save settings:', e);
    }
  }

  public getSettings(): AudioSettings {
    return this.settings;
  }

  public updateSettings(settings: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...settings };
    this.saveSettings();
    this.notifySubscribers();
  }

  public getSFXEnabled(): boolean {
    return !this.settings.muteAll && this.settings.sfxEnabled;
  }

  public setSFXEnabled(enabled: boolean): void {
    this.updateSettings({ sfxEnabled: enabled });
  }

  public getMusicMuted(): boolean {
    return this.settings.muteMusic;
  }

  public setMusicMuted(muted: boolean): void {
    this.updateSettings({ muteMusic: muted });
  }

  public getMusicVolumeMultiplier(): number {
    if (this.settings.muteAll || this.settings.muteMusic) return 0;
    return (this.settings.masterVolume / 100) * (this.settings.musicVolume / 100);
  }

  public getSFXVolumeMultiplier(): number {
    if (this.settings.muteAll || !this.settings.sfxEnabled) return 0;
    return (this.settings.masterVolume / 100) * (this.settings.effectsVolume / 100);
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!this.audioContext) {
      this.audioContext = new AudioContextClass();
    }
    return this.audioContext;
  }

  public resumeAudioContext() {
    const ctx = this.getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(e => console.log('[SoundManager] AudioContext resume failed:', e));
    }
    if (this.currentAudio && this.currentAudio.paused && this.activeTrackId) {
      this.currentAudio.play().catch(e => console.log('[SoundManager] Resume play failed:', e));
    }
  }

  // --- Sound Effects Synthesis (Oscillators) ---
  private playSynthSound(freqs: number[], durations: number[], type: OscillatorType = 'sine', volumeScale: number = 1) {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(e => console.log('[SoundManager] AudioContext resume blocked:', e));
    }

    const targetVolume = this.getSFXVolumeMultiplier() * volumeScale;
    if (targetVolume <= 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;

    if (freqs.length === 1) {
      osc.frequency.setValueAtTime(freqs[0], now);
    } else if (freqs.length > 1) {
      osc.frequency.setValueAtTime(freqs[0], now);
      let timeOffset = 0;
      for (let i = 1; i < freqs.length; i++) {
        timeOffset += durations[i - 1];
        osc.frequency.exponentialRampToValueAtTime(freqs[i], now + timeOffset);
      }
    }

    const totalDuration = durations.reduce((a, b) => a + b, 0);
    gain.gain.setValueAtTime(targetVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + totalDuration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + totalDuration + 0.05);
  }

  public playClick() {
    this.playSynthSound([800, 1200], [0.05], 'sine', 0.15);
  }

  public playPlace() {
    this.playSynthSound([200, 600], [0.15], 'triangle', 0.5);
  }

  public playDemolish() {
    this.playSynthSound([150, 40], [0.3], 'triangle', 0.6);
  }

  public playGoalComplete() {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const targetVolume = this.getSFXVolumeMultiplier() * 0.4;
    if (targetVolume <= 0) return;

    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(targetVolume, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.35);
    });
  }

  // --- Music Playback API ---
  public getActiveTrackName(): string | null {
    return this.activeTrackId;
  }

  public getCurrentTrack(): TrackMetadata | null {
    if (!this.activeTrackId) return null;
    return resolveTrack(this.activeTrackId) || null;
  }

  public isPlaying(): boolean {
    return this.currentAudio ? !this.currentAudio.paused : false;
  }

  public getCurrentTime(): number {
    return this.currentAudio ? this.currentAudio.currentTime : 0;
  }

  public setCurrentTime(secs: number): void {
    if (this.currentAudio) {
      this.currentAudio.currentTime = secs;
      this.notifySubscribers();
    }
  }

  public getDuration(): number {
    return this.currentAudio && !isNaN(this.currentAudio.duration) ? this.currentAudio.duration : 0;
  }

  public getPlaybackMode(): 'sequential' | 'shuffle' | 'loop' {
    return this.settings.playbackMode;
  }

  public setPlaybackMode(mode: 'sequential' | 'shuffle' | 'loop'): void {
    this.updateSettings({ playbackMode: mode });
  }

  public playNextTrack(): void {
    if (!this.activeTrackId) {
      this.playMusic('dawn');
      return;
    }
    const currentIndex = MUSIC_CATALOG.findIndex(t => t.id === this.activeTrackId);
    if (currentIndex !== -1) {
      let nextIndex = (currentIndex + 1) % MUSIC_CATALOG.length;
      if (this.settings.playbackMode === 'shuffle' && MUSIC_CATALOG.length > 1) {
        do {
          nextIndex = Math.floor(Math.random() * MUSIC_CATALOG.length);
        } while (nextIndex === currentIndex);
      }
      this.playMusic(MUSIC_CATALOG[nextIndex].id);
    }
  }

  public playPreviousTrack(): void {
    if (!this.activeTrackId) {
      this.playMusic('dawn');
      return;
    }
    const currentIndex = MUSIC_CATALOG.findIndex(t => t.id === this.activeTrackId);
    if (currentIndex !== -1) {
      let prevIndex = (currentIndex - 1 + MUSIC_CATALOG.length) % MUSIC_CATALOG.length;
      if (this.settings.playbackMode === 'shuffle' && MUSIC_CATALOG.length > 1) {
        do {
          prevIndex = Math.floor(Math.random() * MUSIC_CATALOG.length);
        } while (prevIndex === currentIndex);
      }
      this.playMusic(MUSIC_CATALOG[prevIndex].id);
    }
  }

  // Volume getters/setters (0.0 to 1.0)
  public getMasterVolume(): number {
    return this.settings.masterVolume / 100;
  }

  public setMasterVolume(vol: number): void {
    this.updateSettings({ masterVolume: Math.round(vol * 100) });
  }

  public getMusicVolume(): number {
    return this.settings.musicVolume / 100;
  }

  public setMusicVolume(vol: number): void {
    this.updateSettings({ musicVolume: Math.round(vol * 100) });
  }

  public getSFXVolume(): number {
    return this.settings.effectsVolume / 100;
  }

  public setSFXVolume(vol: number): void {
    this.updateSettings({ effectsVolume: Math.round(vol * 100) });
  }

  public getSFXMuted(): boolean {
    return !this.settings.sfxEnabled;
  }

  public setSFXMuted(muted: boolean): void {
    this.updateSettings({ sfxEnabled: !muted });
  }

  public subscribe(callback: () => void): () => void {
    this.subscribers.add(callback);
    return () => {
      this.subscribers.delete(callback);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach(cb => cb());
  }

  public playMusic(trackIdOrAlias: string, loop: boolean = true, fadeDurationMs: number = 2000) {
    this.crossfadeMusic(trackIdOrAlias, loop, fadeDurationMs);
  }

  public crossfadeMusic(trackIdOrAlias: string, loop: boolean = true, fadeDurationMs: number = 2000) {
    const trackInfo = resolveTrack(trackIdOrAlias);
    if (!trackInfo) {
      console.warn(`[SoundManager] Track "${trackIdOrAlias}" not found in catalog.`);
      return;
    }

    const trackId = trackInfo.id;
    const fileUrl = `/music/${encodeURIComponent(trackInfo.filename)}`;

    if (this.activeTrackId === trackId) {
      if (this.currentAudio) {
        if (this.currentAudio.paused) {
          this.currentAudio.play().catch(e => console.log('[SoundManager] Play failed:', e));
        }
        this.updateVolume();
      }
      return;
    }

    console.log(`[SoundManager] Crossfading to: ${trackId} (${fileUrl})`);
    
    if (this.activeTrackId && trackId !== 'whispers_marble_hall') {
      this.previousTrackId = this.activeTrackId;
    }

    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }

    if (this.fadingAudio) {
      this.fadingAudio.pause();
      this.fadingAudio = null;
    }

    if (this.currentAudio) {
      this.fadingAudio = this.currentAudio;
    }

    const newAudio = new Audio(fileUrl);
    newAudio.loop = loop;
    newAudio.volume = 0;
    
    this.currentAudio = newAudio;
    this.activeTrackId = trackId;

    newAudio.ontimeupdate = () => {
      this.notifySubscribers();
    };

    newAudio.onended = () => {
      if (this.settings.playbackMode === 'loop') {
        newAudio.play().catch(e => console.log('[SoundManager] Loop play failed:', e));
      } else {
        this.playNextTrack();
      }
    };

    newAudio.play().then(() => {
      this.notifySubscribers();
    }).catch(e => {
      console.log('[SoundManager] Autoplay blocked, will play on user interaction:', e);
      this.autoplayBlocked = true;
      this.notifySubscribers();
    });

    const targetVolume = this.getMusicVolumeMultiplier();
    const startFadingVol = this.fadingAudio ? this.fadingAudio.volume : 0;
    
    this.currentFadeProgress = 0.0;
    this.fadingFadeProgress = startFadingVol / (targetVolume || 1);
    if (isNaN(this.fadingFadeProgress) || this.fadingFadeProgress > 1) {
      this.fadingFadeProgress = 1.0;
    }

    let elapsed = 0;
    const intervalMs = 50;
    
    this.fadeInterval = setInterval(() => {
      elapsed += intervalMs;
      const progress = Math.min(elapsed / fadeDurationMs, 1);
      
      this.currentFadeProgress = progress;
      this.fadingFadeProgress = Math.max(0, 1 - progress);
      
      this.updateVolume();

      if (progress >= 1) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        if (this.fadingAudio) {
          this.fadingAudio.pause();
          this.fadingAudio = null;
        }
        this.currentFadeProgress = 1.0;
        this.fadingFadeProgress = 0.0;
        this.updateVolume();
      }
    }, intervalMs);
  }

  public restorePreviousTrack(fadeDurationMs: number = 2000) {
    if (this.previousTrackId) {
      this.crossfadeMusic(this.previousTrackId, true, fadeDurationMs);
      this.previousTrackId = null;
    } else {
      this.crossfadeMusic('march_of_centurions', true, fadeDurationMs);
    }
  }

  public pauseMusic(): void {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.notifySubscribers();
    }
  }

  public resumeMusic(): void {
    if (this.currentAudio) {
      this.currentAudio.play().then(() => {
        this.notifySubscribers();
      }).catch(err => {
        console.warn('[SoundManager] Resume blocked:', err);
      });
    } else {
      this.playMusic('dawn');
    }
  }

  public stopMusic() {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
    if (this.fadingAudio) {
      this.fadingAudio.pause();
      this.fadingAudio = null;
    }
    this.activeTrackId = null;
    this.notifySubscribers();
  }

  public updateVolume() {
    const targetVolume = this.getMusicVolumeMultiplier();
    if (this.currentAudio) {
      this.currentAudio.volume = targetVolume * this.currentFadeProgress;
    }
    if (this.fadingAudio) {
      this.fadingAudio.volume = targetVolume * this.fadingFadeProgress;
    }
  }

  public updateGameplayState(newState: Partial<GameplayState>) {
    this.gameplayState = { ...this.gameplayState, ...newState };
    this.evaluateAndPlayMusic();
  }

  private evaluateAndPlayMusic() {
    if (!this.gameplayState.gameStarted) {
      this.playMusic('dawn', true, 3000);
      return;
    }

    if (this.gameplayState.isCinematicActive) {
      if (this.gameplayState.cinematicSpeaker === 'Kaelion') {
        this.playMusic('sky_eternal_city', true, 2000);
      } else {
        this.playMusic('echoes_beneath_skies', true, 2000);
      }
      return;
    }

    if (this.gameplayState.money < 0 || this.gameplayState.level >= 35) {
      this.playMusic('kaelion', true, 2000);
      return;
    }

    if (this.gameplayState.population >= 180) {
      this.playMusic('echoes_of_triumph', true, 2000);
      return;
    }

    if (this.gameplayState.isLibraryOrDashboardOpen) {
      this.playMusic('whispers_marble_hall', true, 2000);
      return;
    }

    if (this.gameplayState.population >= 120 || this.gameplayState.selectedTool === BuildingType.Services || this.gameplayState.selectedTool === BuildingType.Decorations) {
      this.playMusic('colosseum', true, 2000);
      return;
    }

    if (this.gameplayState.hasBlacksmith || this.gameplayState.selectedTool === BuildingType.Blacksmith) {
      this.playMusic('centurion', true, 2000);
      return;
    }

    if (this.gameplayState.level >= 5 || this.gameplayState.era >= 2) {
      this.playMusic('rise_of_empire', true, 2000);
      return;
    }

    this.playMusic('march_of_centurions', true, 2000);
  }
}

export const soundManager = new SoundManager();
export default soundManager;

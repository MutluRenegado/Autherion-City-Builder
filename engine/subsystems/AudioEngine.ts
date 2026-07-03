/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';
import { soundManager } from '../../services/soundManager';
import { GENERATED_MUSIC_CATALOG } from './musicCatalog.gen';

export interface SoundtrackEntry {
  id: string;
  title: string;
  filename: string;
  category: string;
  loop: boolean;
  priority: number;
  fadeIn: number;      // in ms
  fadeOut: number;     // in ms
  defaultVolume: number;
  description: string;
  relativePath: string;
  artist: string;
  enabled: boolean;
  unlocked: boolean;
}

export const MUSIC_CATALOG: SoundtrackEntry[] = GENERATED_MUSIC_CATALOG;

export const ALIASES: Record<string, string> = {
  'library': 'whispers_marble_hall',
  'opening': 'echoes_beneath_skies',
  'kaelion_dialogue': 'sky_eternal_city',
  'cinematic': 'echoes_beneath_skies',
  'early': 'march_of_centurions',
  'growing': 'rose_of_empire',
  'military': 'centurion',
  'wonder': 'colosseum',
  'victory': 'echoes_of_triumph',
  'ending': 'eternity_will_erase_you'
};

export const resolveTrack = (trackIdOrAlias: string): SoundtrackEntry | undefined => {
  if (!trackIdOrAlias) return undefined;
  const normalized = trackIdOrAlias.toLowerCase().trim();

  // Try direct match
  let entry = MUSIC_CATALOG.find(t => t.id.toLowerCase() === normalized);
  if (entry) return entry;

  // Try alias match
  const aliasTarget = ALIASES[normalized];
  if (aliasTarget) {
    entry = MUSIC_CATALOG.find(t => t.id.toLowerCase() === aliasTarget.toLowerCase());
    if (entry) return entry;
  }

  // Fallbacks for original canonical IDs
  const FALLBACKS: Record<string, string> = {
    'library': 'whispers_marble_hall',
    'opening': 'echoes_beneath_skies',
    'kaelion': 'sky_eternal_city',
    'gameplay': 'march_of_centurions',
    'empire': 'rose_of_empire',
    'military': 'centurion',
    'wonder': 'colosseum',
    'victory': 'echoes_of_triumph',
    'ending': 'eternity_will_erase_you'
  };
  const fallbackTarget = FALLBACKS[normalized];
  if (fallbackTarget) {
    entry = MUSIC_CATALOG.find(t => t.id.toLowerCase() === fallbackTarget.toLowerCase());
    if (entry) return entry;
  }

  // Fallback search in title/filename
  entry = MUSIC_CATALOG.find(t => 
    t.title.toLowerCase().includes(normalized) || 
    t.filename.toLowerCase().includes(normalized)
  );

  return entry;
};

export type AudioListener = (state: { currentTrackId: string | null; isPlaying: boolean }) => void;

export class AudioEngine implements IEngineModule {
  public name = 'AudioEngine';
  private currentAudio: HTMLAudioElement | null = null;
  private currentTrackId: string | null = null;
  private previousTrackId: string | null = null;
  private isPlaying: boolean = false;
  private listeners: AudioListener[] = [];

  // Web Audio API Nodes
  private audioContext: AudioContext | null = null;
  private currentGainNode: GainNode | null = null;
  private currentFilterNode: BiquadFilterNode | null = null;

  public async init(): Promise<void> {
    console.log('[AudioEngine] WebAudio spatial sound manager initialized.');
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

  private setupAudioGraph(audioElement: HTMLAudioElement) {
    const ctx = this.getAudioContext();
    if (!ctx) return null;

    try {
      const source = ctx.createMediaElementSource(audioElement);
      const filterNode = ctx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(20000, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);

      source.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(ctx.destination);

      return { source, filterNode, gainNode };
    } catch (e) {
      console.error('[AudioEngine] Failed to setup audio graph:', e);
      return null;
    }
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.push(listener);
    listener({ currentTrackId: this.currentTrackId, isPlaying: this.isPlaying });
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(l => l({ currentTrackId: this.currentTrackId, isPlaying: this.isPlaying }));
  }

  public isMusicEnabled(): boolean {
    const settings = soundManager.getSettings();
    return !settings.muteAll && !settings.muteMusic;
  }

  public setMusicEnabled(enabled: boolean): void {
    soundManager.updateSettings({ muteMusic: !enabled });
  }

  private getEffectiveMusicVolume(entry: SoundtrackEntry): number {
    const settings = soundManager.getSettings();
    if (settings.muteAll || settings.muteMusic) return 0;
    return (settings.masterVolume / 100) * (settings.musicVolume / 100) * entry.defaultVolume;
  }

  public updateVolumeSettings() {
    if (!this.currentAudio) return;
    const entry = resolveTrack(this.currentTrackId || '');
    if (!entry) return;

    const targetVolume = this.getEffectiveMusicVolume(entry);
    const ctx = this.getAudioContext();
    if (ctx && this.currentGainNode) {
      this.currentGainNode.gain.setValueAtTime(targetVolume, ctx.currentTime);
    } else {
      this.currentAudio.volume = targetVolume;
    }
    this.notifyListeners();
  }

  public getMusicCatalog(): SoundtrackEntry[] {
    return MUSIC_CATALOG;
  }

  public getCurrentTrackId(): string | null {
    return this.currentTrackId;
  }

  public getPreviousTrackId(): string | null {
    return this.previousTrackId;
  }

  /**
   * Primary adaptive audio transition interface.
   * Modifies currently playing track parameters if track remains the same,
   * or crossfades tracks if a different track is requested.
   */
  public playTrack(trackId: string, volumeMultiplier: number = 1.0, fadeDurationMs: number = 2000, lowpassFreqHz: number = 20000) {
    const entry = resolveTrack(trackId);
    if (!entry) {
      console.warn(`[AudioEngine] Track ${trackId} not found.`);
      return;
    }

    const ctx = this.getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const baseVolume = this.getEffectiveMusicVolume(entry);
    const targetVolume = baseVolume * volumeMultiplier;

    // 1. If same track is playing, adjust parameters smoothly
    if (this.currentTrackId === entry.id && this.currentAudio) {
      if (ctx && this.currentGainNode) {
        const now = ctx.currentTime;
        this.currentGainNode.gain.setValueAtTime(this.currentGainNode.gain.value, now);
        this.currentGainNode.gain.linearRampToValueAtTime(targetVolume, now + fadeDurationMs / 1000);
      } else {
        this.currentAudio.volume = targetVolume;
      }

      if (ctx && this.currentFilterNode) {
        const now = ctx.currentTime;
        this.currentFilterNode.frequency.setValueAtTime(this.currentFilterNode.frequency.value, now);
        this.currentFilterNode.frequency.exponentialRampToValueAtTime(Math.max(200, lowpassFreqHz), now + fadeDurationMs / 1000);
      }
      return;
    }

    // 2. Different track: Perform crossfade
    console.log(`[AudioEngine] Crossfading to track: ${entry.id} (${entry.title})`);
    
    if (entry.id === 'whispers_marble_hall') {
      this.previousTrackId = this.currentTrackId;
    }

    const nextAudio = new Audio(`/music/${entry.filename}`);
    nextAudio.loop = entry.loop;
    
    const nextGraph = this.setupAudioGraph(nextAudio);

    nextAudio.play().then(() => {
      this.isPlaying = true;
      this.notifyListeners();
    }).catch(e => {
      console.warn('[AudioEngine] Playback blocked or error:', e);
      this.isPlaying = true;
      this.notifyListeners();
    });

    const prevAudio = this.currentAudio;
    const prevGainNode = this.currentGainNode;

    if (ctx && nextGraph) {
      const now = ctx.currentTime;
      const fadeSecs = fadeDurationMs / 1000;

      // Fade in next
      nextGraph.gainNode.gain.setValueAtTime(0, now);
      nextGraph.gainNode.gain.linearRampToValueAtTime(targetVolume, now + fadeSecs);

      // Set initial lowpass filter frequency ramp
      nextGraph.filterNode.frequency.setValueAtTime(20000, now);
      nextGraph.filterNode.frequency.exponentialRampToValueAtTime(Math.max(200, lowpassFreqHz), now + fadeSecs);

      // Fade out previous
      if (prevGainNode) {
        prevGainNode.gain.setValueAtTime(prevGainNode.gain.value, now);
        prevGainNode.gain.linearRampToValueAtTime(0, now + fadeSecs);
      }

      // Disconnect/pause previous after crossfade completes
      setTimeout(() => {
        if (prevAudio && this.currentAudio !== prevAudio) {
          prevAudio.pause();
          prevAudio.src = '';
        }
      }, fadeDurationMs);

      this.currentAudio = nextAudio;
      this.currentGainNode = nextGraph.gainNode;
      this.currentFilterNode = nextGraph.filterNode;
    } else {
      // Fallback
      nextAudio.volume = targetVolume;
      if (prevAudio) {
        prevAudio.pause();
      }
      this.currentAudio = nextAudio;
    }

    this.currentTrackId = entry.id;
  }

  // Wrapper play/crossfade calls for backwards compatibility
  public play(trackId: string) {
    this.playTrack(trackId, 1.0, 2000, 20000);
  }

  public crossfade(trackId: string) {
    this.playTrack(trackId, 1.0, 2000, 20000);
  }

  public pauseMusic() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.isPlaying = false;
      this.notifyListeners();
    }
  }

  public resumeMusic() {
    if (this.currentAudio) {
      this.currentAudio.play().then(() => {
        this.isPlaying = true;
        this.notifyListeners();
      }).catch(e => {
        console.warn('[AudioEngine] Resume failed:', e);
      });
    } else if (this.currentTrackId) {
      const track = this.currentTrackId;
      this.currentTrackId = null;
      this.playTrack(track, 1.0, 2000, 20000);
    }
  }

  public restorePreviousTrack() {
    if (this.previousTrackId) {
      this.playTrack(this.previousTrackId, 1.0, 2000, 20000);
      this.previousTrackId = null;
    } else {
      this.playTrack('gameplay', 1.0, 2000, 20000);
    }
  }

  public stopMusic() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.src = '';
      this.currentAudio = null;
      this.currentTrackId = null;
      this.currentGainNode = null;
      this.currentFilterNode = null;
      this.isPlaying = false;
      this.notifyListeners();
    }
  }

  public playSound(soundId: string): void {
    // Spatial SFX stub
  }
}

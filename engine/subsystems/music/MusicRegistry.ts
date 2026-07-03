/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicTheme } from './MusicTheme';
import { MusicEmotion } from './MusicEmotion';

export interface ThemeEmotionConfig {
  trackId: string;
  baseVolume: number;
  enabledLayers: string[];
}

export class MusicRegistry {
  private static registry: Record<string, Record<string, ThemeEmotionConfig>> = {
    [MusicTheme.Opening]: {
      [MusicEmotion.Mystery]: { trackId: 'echoes_beneath_skies', baseVolume: 0.8, enabledLayers: ['strings', 'choir', 'low_drones'] },
      [MusicEmotion.Silence]: { trackId: 'echoes_beneath_skies', baseVolume: 0.05, enabledLayers: ['low_drones'] },
      [MusicEmotion.Hope]: { trackId: 'march_of_centurions', baseVolume: 0.7, enabledLayers: ['strings', 'brass', 'woodwinds'] },
      [MusicEmotion.Reflection]: { trackId: 'whispers_marble_hall', baseVolume: 0.5, enabledLayers: ['strings', 'bells'] },
      [MusicEmotion.Wisdom]: { trackId: 'sky_eternal_city', baseVolume: 0.8, enabledLayers: ['strings', 'choir', 'solo_instruments'] }
    },
    [MusicTheme.Gameplay]: {
      [MusicEmotion.Hope]: { trackId: 'march_of_centurions', baseVolume: 0.7, enabledLayers: ['strings', 'woodwinds', 'percussion'] },
      [MusicEmotion.Wonder]: { trackId: 'colosseum', baseVolume: 0.8, enabledLayers: ['strings', 'choir', 'brass', 'percussion'] },
      [MusicEmotion.Peace]: { trackId: 'dawn', baseVolume: 0.6, enabledLayers: ['strings', 'woodwinds', 'ambient_wind'] },
      [MusicEmotion.Triumph]: { trackId: 'echoes_of_triumph', baseVolume: 0.9, enabledLayers: ['strings', 'choir', 'brass', 'percussion', 'bells'] },
      [MusicEmotion.Crisis]: { trackId: 'eternity_will_erase_you', baseVolume: 0.7, enabledLayers: ['strings', 'choir', 'low_drones'] },
      [MusicEmotion.Danger]: { trackId: 'centurion', baseVolume: 0.8, enabledLayers: ['strings', 'brass', 'percussion'] },
      [MusicEmotion.Revolt]: { trackId: 'centurion', baseVolume: 0.85, enabledLayers: ['strings', 'brass', 'percussion'] },
      [MusicEmotion.War]: { trackId: 'centurion', baseVolume: 0.9, enabledLayers: ['strings', 'brass', 'percussion'] },
      [MusicEmotion.Reflection]: { trackId: 'whispers_marble_hall', baseVolume: 0.6, enabledLayers: ['strings'] }
    },
    [MusicTheme.Kaelion]: {
      [MusicEmotion.Wisdom]: { trackId: 'sky_eternal_city', baseVolume: 0.8, enabledLayers: ['strings', 'choir', 'solo_instruments'] },
      [MusicEmotion.Reflection]: { trackId: 'sky_eternal_city', baseVolume: 0.7, enabledLayers: ['strings', 'solo_instruments'] }
    },
    [MusicTheme.Senate]: {
      [MusicEmotion.Reflection]: { trackId: 'whispers_marble_hall', baseVolume: 0.7, enabledLayers: ['strings', 'low_drones'] }
    }
  };

  public static getTrackConfig(theme: MusicTheme | string, emotion: MusicEmotion | string): ThemeEmotionConfig {
    const normalizedTheme = theme as MusicTheme;
    const normalizedEmotion = emotion as MusicEmotion;

    const themeConfig = this.registry[normalizedTheme] || this.registry[MusicTheme.Gameplay];
    const config = themeConfig[normalizedEmotion] || themeConfig[MusicEmotion.Hope] || { trackId: 'march_of_centurions', baseVolume: 0.7, enabledLayers: [] };
    return config;
  }
}

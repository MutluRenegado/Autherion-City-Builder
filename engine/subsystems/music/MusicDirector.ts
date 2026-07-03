/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../../events/EventBus';
import { MusicTheme } from './MusicTheme';
import { MusicEmotion } from './MusicEmotion';
import { MusicLayer } from './MusicLayer';
import { MusicPriority } from './MusicPriority';
import { MusicEvent } from './MusicEvents';
import { MusicRequest } from './MusicTypes';
import { musicStateMachine } from './MusicStateMachine';
import { MusicRegistry } from './MusicRegistry';
import { themeRegistry } from './ThemeRegistry';
import { layerRegistry } from './LayerRegistry';
import { priorityResolver } from './PriorityResolver';
import { transitionEngine } from './TransitionEngine';
import { cinematicThemeManager } from '../../../components/cinematic/CinematicThemes';

class MusicDirector {
  private initialized = false;

  public initialize(): void {
    if (this.initialized) return;
    console.log('[MusicDirector] Initializing Music Director Subsystem...');
    this.bindEvents();
    this.initialized = true;
    console.log('[MusicDirector] Music Director Subsystem events bound.');
  }

  /**
   * High-level request transition interface with priority resolution.
   */
  public transition(request: MusicRequest): void {
    const winningRequest = priorityResolver.submitRequest(request);
    if (!winningRequest) return;
    this.applyRequest(winningRequest);
  }

  /**
   * Release an active request from a subsystem (e.g. battle ended).
   */
  public releaseRequest(requesterId: string): void {
    const winningRequest = priorityResolver.removeRequest(requesterId);
    if (winningRequest) {
      this.applyRequest(winningRequest);
    } else {
      // Fallback to ambient default
      this.transition({
        emotion: MusicEmotion.Hope,
        intensity: 0.6,
        duration: 3000,
        priority: MusicPriority.Ambient,
        requesterId: 'default_ambient'
      });
    }
  }

  /**
   * Publish a high-level game event to evolve the music.
   */
  public publishEvent(event: string | MusicEvent, data?: any): void {
    console.log(`[MusicDirector] Event received: ${event}`);
    
    switch (event) {
      case MusicEvent.GAME_STARTED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.Hope,
          intensity: 0.6,
          duration: 3000,
          priority: MusicPriority.Ambient,
          requesterId: 'game_started_event'
        });
        break;

      case MusicEvent.ERA_STARTED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.Renewal,
          intensity: 0.6,
          duration: 4000,
          priority: MusicPriority.Era,
          requesterId: 'era_started_event'
        });
        break;

      case MusicEvent.ERA_COMPLETED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.Triumph,
          intensity: 0.9,
          duration: 3000,
          priority: MusicPriority.Era,
          requesterId: 'era_completed_event'
        });
        break;

      case MusicEvent.COUNCIL_SESSION_STARTED:
        this.transition({
          theme: MusicTheme.Senate,
          emotion: MusicEmotion.Reflection,
          intensity: 0.5,
          duration: 2500,
          priority: MusicPriority.Council,
          requesterId: 'council_session_started_event'
        });
        break;

      case MusicEvent.REVOLT_STARTED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.Revolt,
          intensity: 0.85,
          duration: 2000,
          priority: MusicPriority.Revolt,
          requesterId: 'revolt_started_event'
        });
        break;

      case MusicEvent.REVOLT_ENDED:
        this.releaseRequest('revolt_started_event');
        break;

      case MusicEvent.BATTLE_STARTED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.War,
          intensity: 0.95,
          duration: 1500,
          priority: MusicPriority.Battle,
          requesterId: 'battle_started_event'
        });
        break;

      case MusicEvent.BATTLE_ENDED:
        this.releaseRequest('battle_started_event');
        break;

      case MusicEvent.BADGE_EARNED:
      case MusicEvent.WONDER_COMPLETED:
        this.transition({
          theme: MusicTheme.Gameplay,
          emotion: MusicEmotion.Celebration,
          intensity: 0.85,
          duration: 2000,
          priority: MusicPriority.Reward,
          requesterId: 'reward_ceremony_event'
        });
        setTimeout(() => {
          this.releaseRequest('reward_ceremony_event');
        }, 8000);
        break;

      default:
        console.log(`[MusicDirector] Unhandled event: ${event}`);
        break;
    }
  }

  private applyRequest(request: MusicRequest): void {
    const theme = request.theme || themeRegistry.getActiveTheme();
    const emotion = request.emotion;
    const intensity = request.intensity !== undefined ? request.intensity : 1.0;
    const duration = request.duration !== undefined ? request.duration : 2000;

    const config = MusicRegistry.getTrackConfig(theme, emotion);

    themeRegistry.setActiveTheme(theme);
    
    const layers = config.enabledLayers.map(l => l as MusicLayer);
    layerRegistry.setLayers(layers);

    musicStateMachine.updateState({
      theme,
      emotion,
      intensity,
      activeLayers: layerRegistry.getActiveLayers(),
      trackId: config.trackId
    });

    let volMultiplier = intensity * config.baseVolume;
    if (emotion === MusicEmotion.Silence) {
      volMultiplier = Math.max(0.04, intensity * 0.08);
    }

    const cutoffFreq = layerRegistry.calculateFilterCutoff();

    transitionEngine.executeTransition(config.trackId, volMultiplier, duration, cutoffFreq);
  }

  private bindEvents(): void {
    eventBus.on('GAME_STARTED', () => this.publishEvent(MusicEvent.GAME_STARTED));
    eventBus.on('ERA_COMPLETE', () => this.publishEvent(MusicEvent.ERA_COMPLETED));
    
    eventBus.on('POPULATION_MUTATED', (data: any) => {
      if (data.totalPopulation >= 180) {
        this.publishEvent(MusicEvent.WONDER_COMPLETED);
      }
    });

    eventBus.on('STORYTELLER_CINEMATIC_START', () => {
      const speed = cinematicThemeManager.getPlaybackSpeed();
      this.transition({
        theme: MusicTheme.Opening,
        emotion: MusicEmotion.Mystery,
        intensity: 0.8,
        duration: 2000 / speed,
        priority: MusicPriority.Storyteller,
        requesterId: 'opening_cinematic'
      });
    });

    eventBus.on('STORYTELLER_CINEMATIC_END', () => {
      this.releaseRequest('opening_cinematic');
    });
  }
}

export const musicDirector = new MusicDirector();
export default musicDirector;

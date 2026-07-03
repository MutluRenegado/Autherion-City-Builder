/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IntroPlayer } from './IntroPlayer';
import { IntroController } from './IntroController';
import { introState, IntroState } from './IntroState';
import { storytellerService } from '../storyteller/StorytellerService';

export class IntroManager {
  private static instance: IntroManager;
  private player: IntroPlayer;
  private controller: IntroController;
  private initialized: boolean = false;

  private constructor() {
    this.player = new IntroPlayer();
    this.controller = new IntroController(this.player);
  }

  public static getInstance(): IntroManager {
    if (!IntroManager.instance) {
      IntroManager.instance = new IntroManager();
    }
    return IntroManager.instance;
  }

  public initialize(): void {
    if (this.initialized) return;
    introState.loadFromStorage();
    // Synchronize storyteller memory with storage completed flag
    if (introState.getState().completed) {
      storytellerService.chronicleManager.markIntroductionCompleted();
    }
    this.initialized = true;
    console.log('[IntroManager] Initialized.');
  }

  public play(onComplete?: () => void): void {
    this.controller.startIntro(onComplete, false);
  }

  public skip(): void {
    this.controller.skipIntro();
  }

  public pause(): void {
    this.controller.pauseIntro();
  }

  public resume(): void {
    this.controller.resumeIntro();
  }

  public replay(onBackToGame?: () => void): void {
    this.controller.startIntro(onBackToGame, true);
  }

  public complete(): void {
    introState.setCompleted(true);
    storytellerService.chronicleManager.markIntroductionCompleted();
  }

  public hasCompletedIntroduction(): boolean {
    return introState.getState().completed || storytellerService.chronicleManager.hasCompletedIntroduction();
  }

  public getIntroState(): IntroState {
    return introState.getState();
  }
}

export const introManager = IntroManager.getInstance();

// Expose globally for browser console debugging / testing
if (typeof window !== 'undefined') {
  (window as any).introManager = introManager;
}

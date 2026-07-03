/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IntroPlayer } from './IntroPlayer';
import { introState } from './IntroState';
import { engine } from '../EngineCore';
import { storytellerService } from '../storyteller/StorytellerService';

export class IntroController {
  private player: IntroPlayer;
  private previousLoopState: boolean = false;
  private previousLoopSpeed: number = 1;

  constructor(player: IntroPlayer) {
    this.player = player;
  }

  public startIntro(onComplete?: () => void, isReplay: boolean = false): void {
    introState.setPlaying(true);
    introState.setIsReplay(isReplay);
    
    if (isReplay) {
      // Pause current gameplay safely
      this.previousLoopState = engine.loop.getIsRunning();
      this.previousLoopSpeed = engine.loop.getSpeed();
      engine.loop.stop();
    }

    this.player.play(() => {
      introState.setPlaying(false);
      
      if (isReplay) {
        // Restore gameplay state
        if (this.previousLoopState) {
          engine.loop.start();
        }
        engine.loop.setSpeed(this.previousLoopSpeed);
      }
      
      // Mark introduction completed
      introState.setCompleted(true);
      storytellerService.chronicleManager.markIntroductionCompleted();

      if (onComplete) {
        onComplete();
      }
    }, isReplay);
  }

  public skipIntro(): void {
    this.player.skip();
  }

  public pauseIntro(): void {
    introState.setPaused(true);
    this.player.pause();
  }

  public resumeIntro(): void {
    introState.setPaused(false);
    this.player.resume();
  }
}

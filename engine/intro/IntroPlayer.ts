/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IntroScene } from './IntroScene';
import { storytellerService } from '../storyteller/StorytellerService';
import { StorySequence } from '../storyteller/types';
import { eventBus } from '../events/EventBus';
import { soundManager } from '../../services/soundManager';
import { engine } from '../EngineCore';

export class IntroPlayer {
  private introScene: IntroScene;
  private onCompleteCallback?: () => void;
  private isReplay: boolean = false;

  constructor() {
    this.introScene = new IntroScene();
  }

  public play(onComplete?: () => void, isReplay: boolean = false): void {
    this.onCompleteCallback = onComplete;
    this.isReplay = isReplay;

    const openingSeq = this.introScene.getSequence();
    if (!openingSeq) {
      console.error('[IntroPlayer] Opening cinematic sequence not found!');
      this.complete();
      return;
    }

    soundManager.updateGameplayState({ isCinematicActive: true });
    
    eventBus.emit('STORYTELLER_CINEMATIC_START', { sequenceId: openingSeq.id });

    // Inject callbacks into the sequence
    const sequence: StorySequence = {
      ...openingSeq,
      onComplete: () => {
        this.complete();
      }
    };

    // Play the sequence using Storyteller's sequence manager
    storytellerService.sequenceManager.playSequence(sequence);
  }

  public skip(): void {
    storytellerService.sequenceManager.skipSequence();
    // In case the sequence manager skip doesn't trigger STORYTELLER_CINEMATIC_END
    eventBus.emit('STORYTELLER_CINEMATIC_END');
    this.complete();
  }

  public pause(): void {
    engine.audioEngine.pauseMusic();
  }

  public resume(): void {
    engine.audioEngine.resumeMusic();
  }

  private complete(): void {
    eventBus.emit('STORYTELLER_CINEMATIC_END', { sequenceId: this.introScene.getSequenceId() });
    soundManager.updateGameplayState({ isCinematicActive: false, cinematicSpeaker: null });
    
    if (this.onCompleteCallback) {
      this.onCompleteCallback();
      this.onCompleteCallback = undefined;
    }
  }
}

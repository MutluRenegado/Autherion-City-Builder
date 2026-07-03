/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from './types';
import { DialogueManager } from './DialogueManager';
import { ChronicleManager } from './ChronicleManager';
import { soundManager } from '../../services/soundManager';

export class StorySequenceManager {
  public activeSequence: StorySequence | null = null;
  public currentIndex: number = 0;
  
  constructor(
    private dialogueManager: DialogueManager,
    private chronicleManager: ChronicleManager
  ) {}

  public playSequence(sequence: StorySequence) {
    console.log('[DEBUG_FLOW] StorySequenceManager.start()');
    if (this.activeSequence && this.activeSequence.isCinematic) {
      // Don't interrupt cinematics
      return;
    }
    
    this.activeSequence = sequence;
    this.chronicleManager.markDialogueSeen(sequence.id);
    
    if (sequence.isCinematic) {
      soundManager.updateGameplayState({ isCinematicActive: true });
    }
    
    this.currentIndex = 0;
    this.playCurrentIndex();
  }

  public advance() {
    if (!this.activeSequence) return;
    
    this.currentIndex++;
    if (this.currentIndex >= this.activeSequence.dialogues.length) {
      this.endSequence();
    } else {
      this.playCurrentIndex();
    }
  }

  public previous() {
    if (!this.activeSequence) return;
    
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.playCurrentIndex();
    }
  }

  public skipSequence() {
    if (!this.activeSequence) return;
    this.endSequence();
  }

  public reset(): void {
    const wasCinematic = this.activeSequence?.isCinematic;
    this.activeSequence = null;
    this.currentIndex = 0;
    this.dialogueManager.clearDialogue();
    if (wasCinematic) {
      soundManager.updateGameplayState({ isCinematicActive: false, cinematicSpeaker: null });
    }
  }

  public getActiveSequence(): StorySequence | null {
    return this.activeSequence;
  }

  public getCurrentIndex(): number {
    return this.currentIndex;
  }

  private playCurrentIndex() {
    if (!this.activeSequence) return;
    const dialogue = this.activeSequence.dialogues[this.currentIndex];
    this.chronicleManager.markDialogueSeen(dialogue.id);
    
    if (this.activeSequence.isCinematic) {
      soundManager.updateGameplayState({ cinematicSpeaker: dialogue.speaker });
    }
    
    this.dialogueManager.playDialogue(dialogue);
  }

  private endSequence() {
    const wasCinematic = this.activeSequence?.isCinematic;
    if (this.activeSequence?.onComplete) {
      this.activeSequence.onComplete();
    }
    this.activeSequence = null;
    this.currentIndex = 0;
    this.dialogueManager.clearDialogue();
    
    if (wasCinematic) {
      soundManager.updateGameplayState({ isCinematicActive: false, cinematicSpeaker: null });
    }
  }
}

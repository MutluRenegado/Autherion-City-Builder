/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from './types';
import { DialogueManager } from './DialogueManager';
import { ChronicleManager } from './ChronicleManager';

export class StorySequenceManager {
  private activeSequence: StorySequence | null = null;
  private currentIndex: number = 0;
  
  constructor(
    private dialogueManager: DialogueManager,
    private chronicleManager: ChronicleManager
  ) {}

  public playSequence(sequence: StorySequence) {
    if (this.activeSequence && this.activeSequence.isCinematic) {
      // Don't interrupt cinematics
      return;
    }
    
    this.activeSequence = sequence;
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

  public skipSequence() {
    if (!this.activeSequence) return;
    this.endSequence();
  }

  public getActiveSequence(): StorySequence | null {
    return this.activeSequence;
  }

  private playCurrentIndex() {
    if (!this.activeSequence) return;
    const dialogue = this.activeSequence.dialogues[this.currentIndex];
    this.chronicleManager.markDialogueSeen(dialogue.id);
    this.dialogueManager.playDialogue(dialogue);
  }

  private endSequence() {
    if (this.activeSequence?.onComplete) {
      this.activeSequence.onComplete();
    }
    this.activeSequence = null;
    this.currentIndex = 0;
    this.dialogueManager.clearDialogue();
  }
}

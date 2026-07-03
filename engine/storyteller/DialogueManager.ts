/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoryDialogue } from './types';

export type DialogueListener = (dialogue: StoryDialogue | null) => void;

export class DialogueManager {
  private activeDialogue: StoryDialogue | null = null;
  private listeners: DialogueListener[] = [];

  public playDialogue(dialogue: StoryDialogue) {
    console.log('[DEBUG_FLOW] DialogueManager.start()');
    console.log('[Storyteller] Dialogue started');
    this.activeDialogue = dialogue;
    this.notifyListeners();
  }

  public clearDialogue() {
    this.activeDialogue = null;
    this.notifyListeners();
  }

  public getActiveDialogue(): StoryDialogue | null {
    return this.activeDialogue;
  }

  public subscribe(listener: DialogueListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(l => l(this.activeDialogue));
  }
}

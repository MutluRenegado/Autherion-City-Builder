/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoryMemory } from './types';

export class ChronicleManager {
  private memory: StoryMemory = {
    introductionCompleted: false,
    seenDialogues: [],
    unlockedChronicles: [],
    favoriteSpeeches: []
  };

  public getMemory(): StoryMemory {
    return this.memory;
  }

  public loadMemory(data: Partial<StoryMemory>) {
    this.memory = { ...this.memory, ...data };
  }

  public reset(): void {
    this.memory = {
      introductionCompleted: false,
      seenDialogues: [],
      unlockedChronicles: [],
      favoriteSpeeches: []
    };
  }

  public markIntroductionCompleted() {
    this.memory.introductionCompleted = true;
  }

  public hasCompletedIntroduction(): boolean {
    return this.memory.introductionCompleted;
  }

  public markDialogueSeen(id: string) {
    if (!this.memory.seenDialogues.includes(id)) {
      this.memory.seenDialogues.push(id);
    }
  }

  public hasSeenDialogue(id: string): boolean {
    return this.memory.seenDialogues.includes(id);
  }

  public unlockChronicle(id: string) {
    if (!this.memory.unlockedChronicles.includes(id)) {
      this.memory.unlockedChronicles.push(id);
    }
  }
}

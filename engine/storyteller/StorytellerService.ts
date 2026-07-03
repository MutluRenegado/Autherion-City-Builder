/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../events/EventBus';
import { ChronicleManager } from './ChronicleManager';
import { DialogueManager } from './DialogueManager';
import { StorySequenceManager } from './StorySequenceManager';
import { StorySequence } from './types';
import { storyContentLoader } from './StoryContentLoader';
import { progressionService } from '../../services/progression';
import { musicDirector } from '../subsystems/music/MusicDirector';

class StorytellerService {
  public chronicleManager: ChronicleManager;
  public dialogueManager: DialogueManager;
  public sequenceManager: StorySequenceManager;
  private initialized = false;
  
  constructor() {
    this.chronicleManager = new ChronicleManager();
    this.dialogueManager = new DialogueManager();
    this.sequenceManager = new StorySequenceManager(this.dialogueManager, this.chronicleManager);
  }

  public initialize() {
    console.log('[StorytellerService] Initializing...');
    if (this.initialized) return;
    musicDirector.initialize();
    this.bindEvents();
    this.initialized = true;
    console.log('[StorytellerService] Initialized and events bound.');
  }

  public reset(): void {
    console.log('[StorytellerService] Resetting...');
    this.chronicleManager.reset();
    this.sequenceManager.reset();
  }

  private bindEvents() {
    console.log('[StorytellerService] Binding events...');
    eventBus.on('GAME_STARTED', () => {
      console.log('[DEBUG_FLOW] StorytellerService receives GAME_STARTED');
      console.log('[StorytellerService] GAME_STARTED event received. Introduction completed:', this.chronicleManager.hasCompletedIntroduction());
      // Handled independently by IntroManager now
    });

    eventBus.on('TILE_CHANGED', (data: any) => {
      const seq = storyContentLoader.getSequence('FIRST_BUILDING');
      if (seq && data.buildingType && !this.chronicleManager.hasSeenDialogue(seq.id)) {
        this.sequenceManager.playSequence(seq);
      }
    });

    progressionService.on('ERA_COMPLETE', (data: any) => {
      const seq = storyContentLoader.getSequence('ERA_CHANGED');
      if (seq && !this.chronicleManager.hasSeenDialogue(seq.id)) {
        this.sequenceManager.playSequence(seq);
      }
    });

    eventBus.on('POPULATION_MUTATED', (data: any) => {
      const seq = storyContentLoader.getSequence('POPULATION_100');
      if (seq && data.totalPopulation >= 100 && !this.chronicleManager.hasSeenDialogue(seq.id)) {
        this.sequenceManager.playSequence(seq);
      }
    });

    eventBus.on('ECONOMY_FINANCIAL_TICK', (data: any) => {
      const seq = storyContentLoader.getSequence('BANKRUPTCY');
      if (seq && data.currentBalance < 0 && !this.chronicleManager.hasSeenDialogue(seq.id)) {
        this.sequenceManager.playSequence(seq);
      }
    });
  }

  private triggerOpeningCinematic() {
    console.log('[StorytellerService] Triggering opening cinematic...');
    const openingSeq = storyContentLoader.getSequence('OPENING_CINEMATIC');
    if (!openingSeq) {
      console.error('[StorytellerService] Opening cinematic sequence not found in loader!');
      return;
    }
    console.log('[DEBUG_FLOW] Opening sequence selected');

    eventBus.emit('STORYTELLER_CINEMATIC_START', { sequenceId: openingSeq.id });
    
    // Inject the completion callback
    const sequence: StorySequence = {
      ...openingSeq,
      onComplete: () => {
        console.log('[StorytellerService] Opening cinematic complete. Marking introduction completed.');
        this.chronicleManager.markIntroductionCompleted();
        eventBus.emit('STORYTELLER_CINEMATIC_END', { sequenceId: openingSeq.id });
      }
    };
    
    this.sequenceManager.playSequence(sequence);
  }
}

export const storytellerService = new StorytellerService();

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../events/EventBus';
import { ChronicleManager } from './ChronicleManager';
import { DialogueManager } from './DialogueManager';
import { StorySequenceManager } from './StorySequenceManager';
import { StorySequence } from './types';
import { OPENING_CINEMATIC_SEQUENCE } from './sequences/OpeningCinematic';
import { FIRST_BUILDING_SEQUENCE } from './sequences/FirstBuilding';

class StorytellerService {
  public chronicleManager: ChronicleManager;
  public dialogueManager: DialogueManager;
  public sequenceManager: StorySequenceManager;
  
  constructor() {
    this.chronicleManager = new ChronicleManager();
    this.dialogueManager = new DialogueManager();
    this.sequenceManager = new StorySequenceManager(this.dialogueManager, this.chronicleManager);
  }

  public initialize() {
    this.bindEvents();
  }

  private bindEvents() {
    eventBus.on('GAME_STARTED', () => {
      if (!this.chronicleManager.hasCompletedIntroduction()) {
        this.triggerOpeningCinematic();
      }
    });

    eventBus.on('TILE_CHANGED', (data: any) => {
      if (data.buildingType && !this.chronicleManager.hasSeenDialogue(FIRST_BUILDING_SEQUENCE.id)) {
        this.sequenceManager.playSequence(FIRST_BUILDING_SEQUENCE);
      }
    });

    // TODO: Add more hooks like ERA_CHANGED, POPULATION_100, ECONOMY_FINANCIAL_TICK (for bankruptcy)
  }

  private triggerOpeningCinematic() {
    // We emit an event so the UI can fade to black and mount the CinematicOverlay
    eventBus.emit('STORYTELLER_CINEMATIC_START', { sequenceId: OPENING_CINEMATIC_SEQUENCE.id });
    
    // Inject the completion callback
    const sequence: StorySequence = {
      ...OPENING_CINEMATIC_SEQUENCE,
      onComplete: () => {
        this.chronicleManager.markIntroductionCompleted();
        eventBus.emit('STORYTELLER_CINEMATIC_END', { sequenceId: OPENING_CINEMATIC_SEQUENCE.id });
      }
    };
    
    this.sequenceManager.playSequence(sequence);
  }
}

export const storytellerService = new StorytellerService();

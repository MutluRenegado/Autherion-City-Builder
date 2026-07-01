/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StoryDialogue {
  id: string;
  speaker: 'Kaelion' | 'Isara' | 'System' | 'Unknown';
  portrait: string; 
  emotion: 'normal' | 'happy' | 'sad' | 'serious' | 'urgent' | 'wise';
  textKey: string; 
  fallbackText: string;
  voiceClipId?: string;
  animation?: string;
  priority: number; 
}

export interface StorySequence {
  id: string;
  isCinematic: boolean;
  dialogues: StoryDialogue[];
  onComplete?: () => void;
}

export interface StoryMemory {
  introductionCompleted: boolean;
  seenDialogues: string[];
  unlockedChronicles: string[];
  favoriteSpeeches: string[];
}

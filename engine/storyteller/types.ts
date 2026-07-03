/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StoryChoice {
  text: string;
  nextDialogueId: string;
}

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
  
  // Rich Storyteller Engine extensions
  title?: string;
  chapter?: string;
  scene?: string;
  backgroundVideo?: string;
  backgroundImage?: string;
  ambientMusic?: string;
  musicIntensity?: number;
  musicFade?: number;
  soundEffect?: string;
  transitionEffect?: 'fade' | 'crossfade' | 'slide' | 'none';
  duration?: number;
  cameraMovement?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'orbit' | 'none';
  choices?: StoryChoice[];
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

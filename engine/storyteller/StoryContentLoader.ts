/// <reference types="vite/client" />
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from './types';

class StoryContentLoader {
  private sequences: Map<string, StorySequence> = new Map();
  private loaded = false;

  public loadAllContent() {
    if (this.loaded) return;
    
    // Auto-discover JSON story files in the fiction folder
    const files = import.meta.glob('../../fiction/**/*.json', { eager: true });
    
    for (const path in files) {
      const module = files[path] as any;
      const sequence = module.default || module;
      if (sequence && sequence.id) {
        this.sequences.set(sequence.id, sequence);
        console.log(`[StoryContentLoader] Loaded story sequence: ${sequence.id} from ${path}`);
      }
    }
    
    this.loaded = true;
  }

  public getSequence(id: string): StorySequence | null {
    this.loadAllContent();
    return this.sequences.get(id) || null;
  }

  public getAllSequences(): StorySequence[] {
    this.loadAllContent();
    return Array.from(this.sequences.values());
  }
}

export const storyContentLoader = new StoryContentLoader();

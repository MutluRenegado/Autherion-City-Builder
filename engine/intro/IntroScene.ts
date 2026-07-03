/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from '../storyteller/types';
import { storyContentLoader } from '../storyteller/StoryContentLoader';

export class IntroScene {
  private sequenceId: string = 'OPENING_CINEMATIC';

  public getSequence(): StorySequence | null {
    return storyContentLoader.getSequence(this.sequenceId);
  }

  public getSequenceId(): string {
    return this.sequenceId;
  }
}

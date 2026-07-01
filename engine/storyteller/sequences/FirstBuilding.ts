/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from '../types';

export const FIRST_BUILDING_SEQUENCE: StorySequence = {
  id: 'FIRST_BUILDING',
  isCinematic: false,
  dialogues: [
    {
      id: 'FB_1',
      speaker: 'Kaelion',
      portrait: 'kaelion_wise',
      emotion: 'happy',
      textKey: 'STORY_FB_1',
      fallbackText: 'A humble beginning. The stones you lay today will outlive us all.',
      priority: 50,
    }
  ]
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StorySequence } from '../types';

export const OPENING_CINEMATIC_SEQUENCE: StorySequence = {
  id: 'OPENING_CINEMATIC',
  isCinematic: true,
  dialogues: [
    {
      id: 'OP_1',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_1',
      fallbackText: 'The Legend Between Horizons',
      priority: 100,
    },
    {
      id: 'OP_2',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_2',
      fallbackText: 'These lands have waited many years for a leader.',
      priority: 100,
    },
    {
      id: 'OP_3',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_3',
      fallbackText: 'Beyond these forests lies opportunity.',
      priority: 100,
    },
    {
      id: 'OP_4',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_4',
      fallbackText: 'Your people believe in your vision.',
      priority: 100,
    },
    {
      id: 'OP_5',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_5',
      fallbackText: 'Every road you build... Every home you raise... Every citizen you inspire...',
      priority: 100,
    },
    {
      id: 'OP_6',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_6',
      fallbackText: 'will become part of your city\'s history.',
      priority: 100,
    },
    {
      id: 'OP_7',
      speaker: 'System',
      portrait: 'none',
      emotion: 'normal',
      textKey: 'STORY_OP_7',
      fallbackText: 'The Legend returns.',
      priority: 100,
    },
    {
      id: 'OP_8',
      speaker: 'Kaelion',
      portrait: 'kaelion_normal',
      emotion: 'wise',
      textKey: 'STORY_OP_8',
      fallbackText: 'Welcome, Mayor.',
      priority: 100,
    },
    {
      id: 'OP_9',
      speaker: 'Kaelion',
      portrait: 'kaelion_serious',
      emotion: 'serious',
      textKey: 'STORY_OP_9',
      fallbackText: 'And never forget...',
      priority: 100,
    },
    {
      id: 'OP_10',
      speaker: 'Kaelion',
      portrait: 'kaelion_serious',
      emotion: 'serious',
      textKey: 'STORY_OP_10',
      fallbackText: 'Aquila non capit muscas.',
      priority: 100,
    }
  ]
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ERAS } from './eras.config';
import { LEVELS } from './levels.config';
import { XP_CONFIG } from './xp.config';
import { BUILDING_UNLOCKS } from './buildings.config';

export const PROGRESSION_CONFIG = {
  MAX_LEVEL: 1001,
  MAX_ERA: 101,
  XP: XP_CONFIG,
  ERAS,
  LEVELS,
  UNLOCKS: {
    BUILDINGS: BUILDING_UNLOCKS
  }
};

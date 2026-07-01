/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ERAS } from './eras.config';
import { XP_CONFIG } from './xp.config';

export interface LevelConfig {
  level: number;
  era: number;
  requiredXp: number;
}

const generateLevels = (): Record<number, LevelConfig> => {
  const levels: Record<number, LevelConfig> = {};
  
  for (let lvl = 1; lvl <= 1001; lvl++) {
    let eraId = Math.ceil(lvl / 10);
    if (lvl === 1001) eraId = 101;
    
    levels[lvl] = {
      level: lvl,
      era: eraId,
      requiredXp: XP_CONFIG.calculateRequiredXP(lvl)
    };
  }
  
  return levels;
};

export const LEVELS: Record<number, LevelConfig> = generateLevels();

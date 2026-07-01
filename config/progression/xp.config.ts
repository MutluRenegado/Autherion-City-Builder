/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const XP_CONFIG = {
  // Global multiplier to easily scale progression pace without changing the formula
  GLOBAL_MULTIPLIER: 1.0,

  // Event XP Rewards
  ACTIONS: {
    BUILD_ROAD: 5,
    BUILD_HOUSE: 10,
    BUILD_DECORATION: 15,
    BUILD_SHOP: 25,
    BUILD_PARK: 30,
    BUILD_UTILITY: 40,
    BUILD_SERVICE: 50,
    BUILD_FACTORY: 75,
    COMPLETE_MISSION: 100,
    POPULATION_MILESTONE: 500, // per 1000 pop
  },

  calculateRequiredXP(level: number): number {
    if (level <= 1) return Math.floor(100 * this.GLOBAL_MULTIPLIER);
    if (level === 2) return Math.floor(150 * this.GLOBAL_MULTIPLIER);
    if (level === 3) return Math.floor(225 * this.GLOBAL_MULTIPLIER);
    if (level === 4) return Math.floor(338 * this.GLOBAL_MULTIPLIER);
    
    // Previous level's required XP * 1.03
    const previous = this.calculateRequiredXP(level - 1) / this.GLOBAL_MULTIPLIER;
    return Math.floor(previous * 1.03 * this.GLOBAL_MULTIPLIER);
  }
};

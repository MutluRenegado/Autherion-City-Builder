/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const MARKET_CONFIG = {
  // Prices will never fall below this percentage of base value (e.g. 0.2 = 20%)
  MIN_PRICE_FLOOR: 0.2,
  
  // Prices will never exceed this percentage of base value (e.g. 5.0 = 500%)
  MAX_PRICE_CEILING: 5.0,

  // How much selling 1 unit affects the local price pool
  PRICE_IMPACT_PER_SELL: 0.001,

  // How much buying 1 unit affects the local price pool
  PRICE_IMPACT_PER_BUY: 0.0015,

  // AI Merchants bring global baseline convergence over time
  // Every tick, prices drift towards their base value by this percentage
  BASELINE_DRIFT_RATE: 0.005,
  
  // Daily consumption per citizen
  CITIZEN_CONSUMPTION: {
    Water: 0.5,
    Bread: 0.2, // 1 Bread feeds 5 citizens per day
  }
};

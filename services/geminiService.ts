/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { aiServiceManager } from './ai';
import { AIGoal, CityStats, Grid, NewsItem } from '../types';

/**
 * Decoupled AI Wrapper Services for SkyMetropolis V1
 * Safely delegates to AIServiceManager without mandating external API keys.
 */

export const generateCityGoal = async (stats: CityStats, grid: Grid): Promise<AIGoal | null> => {
  return aiServiceManager.generateCityGoal(stats, grid);
};

export const generateNewsEvent = async (stats: CityStats, recentAction: string | null): Promise<NewsItem | null> => {
  return aiServiceManager.generateNewsEvent(stats, recentAction);
};
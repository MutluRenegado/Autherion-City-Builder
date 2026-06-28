/**
 * SkyMetropolis V1 — AI Provider Interfaces
 */

import { AIGoal, CityStats, Grid, NewsItem } from '../../types';

export interface AIProvider {
  name: string;
  isConfigured: boolean;
  generateCityGoal(stats: CityStats, grid: Grid): Promise<AIGoal | null>;
  generateNewsEvent(stats: CityStats, recentAction: string | null): Promise<NewsItem | null>;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CityStats, Grid, NewsItem, AIGoal } from '../../types';

export interface AIAdvisorReport {
  advisorName: string;
  advisorType: string;
  avatarColor: string;
  statusSummary: string;
  forecastRating: number;
  recommendations: string[];
}

class AIService {
  public async generateCityGoal(stats: CityStats, grid: Grid): Promise<AIGoal | null> {
    return null;
  }

  public async generateNewsEvent(stats: CityStats, context: any): Promise<NewsItem | null> {
    return null;
  }
}

export const aiService = new AIService();

class AIAdvisorsEngine {
  public async generateSpecialistReports(stats: CityStats, grid: Grid): Promise<AIAdvisorReport[]> {
    return [
      {
        advisorName: 'Mock Advisor',
        advisorType: 'Economy',
        avatarColor: 'text-emerald-400',
        statusSummary: 'Everything looks good.',
        forecastRating: 85,
        recommendations: ['Build more markets.']
      }
    ];
  }
}

export const aiAdvisorsEngine = new AIAdvisorsEngine();

class AIServiceManager {
  public isAIConfigured(): boolean {
    return false;
  }
}

export const aiServiceManager = new AIServiceManager();

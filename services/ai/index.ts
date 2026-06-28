/**
 * SkyMetropolis V1 — AI Service Manager
 */

import { AIProvider } from './types';
import { GeminiProvider } from './providers/GeminiProvider';
import { DisabledProvider } from './providers/DisabledProvider';
import { AIGoal, CityStats, Grid, NewsItem } from '../../types';

export class AIServiceManager {
  private static instance: AIServiceManager;
  private activeProvider: AIProvider;

  private constructor() {
    const gemini = new GeminiProvider();
    if (gemini.isConfigured) {
      this.activeProvider = gemini;
    } else {
      this.activeProvider = new DisabledProvider();
    }
  }

  public static getInstance(): AIServiceManager {
    if (!AIServiceManager.instance) {
      AIServiceManager.instance = new AIServiceManager();
    }
    return AIServiceManager.instance;
  }

  public getActiveProvider(): AIProvider {
    return this.activeProvider;
  }

  public isAIConfigured(): boolean {
    return this.activeProvider.isConfigured;
  }

  public async generateCityGoal(stats: CityStats, grid: Grid): Promise<AIGoal | null> {
    return this.activeProvider.generateCityGoal(stats, grid);
  }

  public async generateNewsEvent(stats: CityStats, recentAction: string | null): Promise<NewsItem | null> {
    return this.activeProvider.generateNewsEvent(stats, recentAction);
  }
}

export const aiServiceManager = AIServiceManager.getInstance();

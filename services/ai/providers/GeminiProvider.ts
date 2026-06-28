/**
 * Google Gemini AI Provider (Optional Plugin)
 */

import { GoogleGenAI, Type } from "@google/genai";
import { AIProvider } from '../types';
import { AIGoal, BuildingType, CityStats, Grid, NewsItem } from '../../../types';
import { DisabledProvider } from './DisabledProvider';

export class GeminiProvider implements AIProvider {
  public name = 'Google Gemini 2.5 Flash';
  public isConfigured = false;
  private ai: GoogleGenAI | null = null;
  private fallbackProvider = new DisabledProvider();

  constructor() {
    const apiKey = 
      (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) || 
      (typeof process !== 'undefined' ? process.env.API_KEY || process.env.VITE_GEMINI_API_KEY : undefined);

    if (apiKey && !apiKey.includes('YOUR_')) {
      try {
        this.ai = new GoogleGenAI({ apiKey });
        this.isConfigured = true;
        console.log("[GeminiProvider] Google Gemini SDK initialized successfully.");
      } catch (e) {
        console.warn("[GeminiProvider] Initialization warning: Gemini API key invalid or unconfigured.", e);
        this.isConfigured = false;
      }
    } else {
      console.warn("[GeminiProvider] VITE_GEMINI_API_KEY not found. Gemini AI features operating in local/disabled mode.");
      this.isConfigured = false;
    }
  }

  public async generateCityGoal(stats: CityStats, grid: Grid): Promise<AIGoal | null> {
    if (!this.isConfigured || !this.ai) {
      return this.fallbackProvider.generateCityGoal(stats, grid);
    }

    try {
      const goalSchema = {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING },
          targetType: { type: Type.STRING, enum: ['population', 'money', 'building_count'] },
          targetValue: { type: Type.INTEGER },
          buildingType: { type: Type.STRING },
          reward: { type: Type.INTEGER },
        },
        required: ['description', 'targetType', 'targetValue', 'reward'],
      };

      const prompt = `Based on city stats (Day ${stats.day}, Pop ${stats.population}, Money $${stats.money}, Weather ${stats.weather}), generate a challenging goal. Return JSON.`;
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: goalSchema,
        },
      });

      if (response.text) {
        const goalData = JSON.parse(response.text) as Omit<AIGoal, 'completed'>;
        return { ...goalData, completed: false };
      }
    } catch (e) {
      console.warn("[GeminiProvider] API call failed or quota reached. Falling back to local procedural goal.", e);
    }

    return this.fallbackProvider.generateCityGoal(stats, grid);
  }

  public async generateNewsEvent(stats: CityStats, recentAction: string | null): Promise<NewsItem | null> {
    if (!this.isConfigured || !this.ai) {
      return this.fallbackProvider.generateNewsEvent(stats, recentAction);
    }

    try {
      const newsSchema = {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['positive', 'negative', 'neutral'] },
        },
        required: ['text', 'type'],
      };

      const prompt = `Generate a short isometric city news headline for weather ${stats.weather} and action ${recentAction || 'none'}.`;
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: newsSchema,
        },
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        return { id: Date.now().toString() + Math.random(), text: data.text, type: data.type };
      }
    } catch (e) {
      console.warn("[GeminiProvider] API call failed. Falling back to local news.", e);
    }

    return this.fallbackProvider.generateNewsEvent(stats, recentAction);
  }
}

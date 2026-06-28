/**
 * Disabled / Local Fallback AI Provider
 * Operates standalone without external APIs or credentials.
 */

import { AIProvider } from '../types';
import { AIGoal, BuildingType, CityStats, Grid, NewsItem } from '../../../types';

export class DisabledProvider implements AIProvider {
  public name = 'Disabled / Local Procedural Engine';
  public isConfigured = false;

  public async generateCityGoal(stats: CityStats, grid: Grid): Promise<AIGoal | null> {
    const counts: Record<string, number> = {};
    grid.flat().forEach(tile => {
      counts[tile.buildingType] = (counts[tile.buildingType] || 0) + 1;
    });

    const residentialCount = counts[BuildingType.Residential] || 0;
    const commercialCount = counts[BuildingType.Commercial] || 0;
    const industrialCount = counts[BuildingType.Industrial] || 0;
    const parkCount = counts[BuildingType.Park] || 0;
    const roadCount = counts[BuildingType.Road] || 0;

    const candidateGoals: Omit<AIGoal, 'completed'>[] = [];

    if (stats.weather === 'Stormy') {
      candidateGoals.push({
        description: "Severe lightning! Construct 2 more Roads for evacuation corridors.",
        targetType: 'building_count',
        targetValue: roadCount + 2,
        buildingType: BuildingType.Road,
        reward: 350,
      });
    } else if (stats.weather === 'Rainy') {
      candidateGoals.push({
        description: "Rainy forecast keeps folks indoors. Build 1 Commercial center for shopping.",
        targetType: 'building_count',
        targetValue: commercialCount + 1,
        buildingType: BuildingType.Commercial,
        reward: 400,
      });
    }

    if (stats.population < 100) {
      candidateGoals.push({
        description: "Urban growth initiative! Reach 80 residents in your city.",
        targetType: 'population',
        targetValue: 80,
        reward: 550,
      });
      candidateGoals.push({
        description: "Erect a new Residential neighborhood for incoming citizens.",
        targetType: 'building_count',
        targetValue: residentialCount + 1,
        buildingType: BuildingType.Residential,
        reward: 300,
      });
    } else {
      candidateGoals.push({
        description: "Metropolis Growth Program! Achieve a grand total of 250 residents.",
        targetType: 'population',
        targetValue: Math.max(stats.population + 40, 250),
        reward: 1000,
      });
    }

    if (candidateGoals.length === 0) {
      candidateGoals.push({
        description: "Improve citizen satisfaction. Construct 1 new Park.",
        targetType: 'building_count',
        targetValue: parkCount + 1,
        buildingType: BuildingType.Park,
        reward: 350,
      });
    }

    const chosen = candidateGoals[Math.floor(Math.random() * candidateGoals.length)];
    return { ...chosen, completed: false };
  }

  public async generateNewsEvent(stats: CityStats, recentAction: string | null): Promise<NewsItem | null> {
    const headlines = [
      "Local mayor promises tax credits for beautiful front lawns.",
      "A friendly stray kitten is appointed Deputy Mayor of AtherionHQ!",
      "City budget meeting finishes early; donuts credited for civic harmony.",
      "AtherionHQ is officially listed as a rising architectural star!"
    ];
    return {
      id: Date.now().toString() + Math.random(),
      text: headlines[Math.floor(Math.random() * headlines.length)],
      type: 'positive'
    };
  }
}

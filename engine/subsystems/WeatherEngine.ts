/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';
import { WeatherType } from '../../types';

export enum Season {
  Spring = 'Spring',
  Summer = 'Summer',
  Autumn = 'Autumn',
  Winter = 'Winter'
}

export class WeatherEngine implements IEngineModule {
  public name = 'WeatherEngine';
  private currentWeather: WeatherType = WeatherType.Sunny;
  
  private currentSeason: Season = Season.Spring;
  private seasonAccumulator: number = 0;
  private readonly SECONDS_PER_SEASON = 300; // 5 minutes real-time per season at 1x speed

  public async init(): Promise<void> {
    console.log('[WeatherEngine] Environmental weather system initialized.');
  }

  public update(dt: number): void {
    // Dynamic weather transitions and Seasons
    this.seasonAccumulator += dt;
    if (this.seasonAccumulator >= this.SECONDS_PER_SEASON) {
      this.seasonAccumulator -= this.SECONDS_PER_SEASON;
      this.advanceSeason();
    }
  }

  private advanceSeason(): void {
    switch (this.currentSeason) {
      case Season.Spring: this.currentSeason = Season.Summer; break;
      case Season.Summer: this.currentSeason = Season.Autumn; break;
      case Season.Autumn: this.currentSeason = Season.Winter; break;
      case Season.Winter: this.currentSeason = Season.Spring; break;
    }
    console.log(`[WeatherEngine] Season changed to ${this.currentSeason}`);
  }

  public getSeason(): Season {
    return this.currentSeason;
  }

  public getWeather(): WeatherType {
    return this.currentWeather;
  }

  public setWeather(weather: WeatherType): void {
    this.currentWeather = weather;
  }
}

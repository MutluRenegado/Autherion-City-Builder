/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';
import { eventBus } from './EventBus';

export type EventCategory = 'disaster' | 'civic' | 'economy' | 'seasonal';

export interface WorldEventConfig {
  id: string;
  name: string;
  category: EventCategory;
  durationTicks: number;
  economicModifier: number;
  happinessModifier: number;
}

export class WorldEventEngine implements IEngineModule {
  public name = 'WorldEventEngine';
  private activeEvents: Map<string, WorldEventConfig> = new Map();

  public async init(): Promise<void> {
    console.log('[WorldEventEngine] World events framework ready for dynamic dispatches.');
  }

  public triggerEvent(eventConfig: WorldEventConfig): void {
    this.activeEvents.set(eventConfig.id, eventConfig);
    eventBus.emit('WORLD_EVENT_STARTED', eventConfig);
    console.log(`[WorldEventEngine] World event triggered: ${eventConfig.name}`);
  }

  public update(dt: number): void {
    // Tick active world events
  }

  public getActiveEvents(): WorldEventConfig[] {
    return Array.from(this.activeEvents.values());
  }
}

export const worldEventEngine = new WorldEventEngine();

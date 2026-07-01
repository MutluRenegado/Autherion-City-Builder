/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../engine/events/EventBus';

export type HistoryEventType = 'ERA_CHANGE' | 'POPULATION_MILESTONE' | 'ECONOMIC_BOOM' | 'ECONOMIC_CRASH' | 'DISASTER' | 'RESEARCH' | 'COMPANY_CREATION' | 'GOVERNMENT_CHANGE' | 'TAX_CHANGE' | 'CONSTRUCTION' | 'AWARD' | 'GENERAL';

export interface HistoryEvent {
  id: string;
  day: number;
  type: HistoryEventType;
  title: string;
  description: string;
  timestamp: number;
}

export interface HistoryState {
  events: HistoryEvent[];
}

class HistoryService {
  private state: HistoryState = {
    events: []
  };
  private listeners: ((acts: any[]) => void)[] = [];

  constructor() {
    this.setupListeners();
  }

  private setupListeners() {
    // Listen to generic game events to auto-log them
    eventBus.on('GAME_LOADED', () => {
      // Don't log game load as a major historic event, but we could
    });
    
    eventBus.on('ERA_ADVANCED', (data: { era: number, day: number }) => {
      this.logEvent('ERA_CHANGE', data.day, `Entered Era ${data.era}`, `The city has advanced to a new era of civilization.`);
    });

    eventBus.on('TECH_UNLOCKED', (data: { techId: string, day?: number }) => {
      this.logEvent('RESEARCH', data.day || 1, 'Technology Researched', `The city has discovered ${data.techId}.`);
    });

    eventBus.on('COMPANY_BANKRUPT', (data: { id: string, name: string, day?: number }) => {
      this.logEvent('ECONOMIC_CRASH', data.day || 1, 'Company Bankruptcy', `${data.name} has declared bankruptcy and closed its doors.`);
    });
  }

  public logEvent(type: HistoryEventType, day: number, title: string, description: string): void {
    const newEvent: HistoryEvent = {
      id: `hist_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      day,
      type,
      title,
      description,
      timestamp: Date.now()
    };
    
    this.state.events.push(newEvent);
    // Sort just in case
    this.state.events.sort((a, b) => a.day - b.day);
    
    eventBus.emit('HISTORY_UPDATED', newEvent);
    this.notify();
  }

  public onLogsUpdated(callback: (acts: any[]) => void) {
    this.listeners.push(callback);
    callback([...this.state.events]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    this.listeners.forEach(l => l([...this.state.events]));
  }

  public getEvents(): HistoryEvent[] {
    return this.state.events;
  }

  public getState(): HistoryState {
    return this.state;
  }

  public loadState(state: HistoryState): void {
    this.state = state;
    eventBus.emit('HISTORY_STATE_CHANGED', this.state);
  }
}

export const historyService = new HistoryService();

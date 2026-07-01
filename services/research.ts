/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../engine/events/EventBus';

export interface TechNode {
  id: string;
  name: string;
  description: string;
  cost: number;
  unlocked: boolean;
  dependencies: string[]; // IDs of techs that must be unlocked first
}

export interface ResearchState {
  researchPoints: number;
  techTree: Record<string, TechNode>;
}

class ResearchService {
  private state: ResearchState = {
    researchPoints: 0,
    techTree: {
      agriculture: {
        id: 'agriculture',
        name: 'Advanced Agriculture',
        description: 'Farms produce 20% more.',
        cost: 100,
        unlocked: false,
        dependencies: []
      },
      metallurgy: {
        id: 'metallurgy',
        name: 'Metallurgy',
        description: 'Unlocks advanced mining and smelting.',
        cost: 250,
        unlocked: false,
        dependencies: ['agriculture']
      }
    }
  };

  public getState(): ResearchState {
    return this.state;
  }

  public addResearchPoints(points: number): void {
    this.state.researchPoints += points;
    eventBus.emit('RESEARCH_STATE_CHANGED', this.state);
  }

  public unlockTech(techId: string): boolean {
    const tech = this.state.techTree[techId];
    if (!tech || tech.unlocked || this.state.researchPoints < tech.cost) return false;

    // Check dependencies
    const canUnlock = tech.dependencies.every(depId => this.state.techTree[depId]?.unlocked);
    if (!canUnlock) return false;

    this.state.researchPoints -= tech.cost;
    tech.unlocked = true;
    
    eventBus.emit('RESEARCH_STATE_CHANGED', this.state);
    eventBus.emit('TECH_UNLOCKED', { techId });
    return true;
  }

  public loadState(state: ResearchState): void {
    this.state = state;
    eventBus.emit('RESEARCH_STATE_CHANGED', this.state);
  }
}

export const researchService = new ResearchService();

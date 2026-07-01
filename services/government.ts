/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../engine/events/EventBus';

export interface Policy {
  id: string;
  name: string;
  description: string;
  costPerTick: number;
  active: boolean;
}

export interface Budgets {
  healthcare: number; // 0 to 1.0 (0% to 100% funding)
  education: number;
  police: number;
  infrastructure: number;
}

export interface GovernmentState {
  taxRate: number; // 0.0 to 1.0
  budget: number;
  policies: Record<string, Policy>;
  budgets: Budgets;
}

class GovernmentService {
  private state: GovernmentState = {
    taxRate: 0.15, // 15% base tax
    budget: 0,
    policies: {
      free_education: {
        id: 'free_education',
        name: 'Free Education',
        description: 'Boosts education but costs money over time.',
        costPerTick: 10,
        active: false,
      },
      healthcare_subsidy: {
        id: 'healthcare_subsidy',
        name: 'Healthcare Subsidy',
        description: 'Boosts health but costs money.',
        costPerTick: 20,
        active: false,
      }
    },
    budgets: {
      healthcare: 0.5, // 50% default funding
      education: 0.5,
      police: 0.5,
      infrastructure: 0.5
    }
  };

  public getState(): GovernmentState {
    return this.state;
  }

  public setTaxRate(rate: number): void {
    this.state.taxRate = Math.max(0, Math.min(1, rate));
    eventBus.emit('GOVERNMENT_STATE_CHANGED', this.state);
  }

  public setBudget(category: keyof Budgets, value: number): void {
    this.state.budgets[category] = Math.max(0, Math.min(1, value));
    eventBus.emit('GOVERNMENT_STATE_CHANGED', this.state);
  }

  public togglePolicy(policyId: string): void {
    if (this.state.policies[policyId]) {
      this.state.policies[policyId].active = !this.state.policies[policyId].active;
      eventBus.emit('GOVERNMENT_STATE_CHANGED', this.state);
    }
  }

  public loadState(state: GovernmentState): void {
    this.state = state;
    eventBus.emit('GOVERNMENT_STATE_CHANGED', this.state);
  }
}

export const governmentService = new GovernmentService();

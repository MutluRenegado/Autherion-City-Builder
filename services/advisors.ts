/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { engine } from '../engine/EngineCore';
import { citizenData, MAX_CITIZENS } from '../engine/data/CitizenDataStore';
import { governmentService } from './government';
import { economyService } from './economy';
import { eventBus } from '../engine/events/EventBus';

export type AdvisorCategory = 'Economy' | 'Construction' | 'Military' | 'Research' | 'Citizen' | 'Finance';

export interface AdvisorMessage {
  id: string;
  category: AdvisorCategory;
  message: string;
  recommendation: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
}

class AdvisorService {
  private activeMessages: Map<string, AdvisorMessage> = new Map();
  private lastEvaluationTick: number = 0;
  private readonly EVALUATION_INTERVAL = 30; // Evaluate every 30 ticks (e.g. 1 in-game week)

  constructor() {
    eventBus.on('SIMULATION_TICK', (data: { tick: number, dt: number }) => {
      if (data.tick - this.lastEvaluationTick >= this.EVALUATION_INTERVAL) {
        this.lastEvaluationTick = data.tick;
        this.runDeterministicRules();
      }
    });
  }

  public getMessages(): AdvisorMessage[] {
    return Array.from(this.activeMessages.values()).sort((a, b) => b.timestamp - a.timestamp);
  }

  public dismissMessage(id: string): void {
    this.activeMessages.delete(id);
    eventBus.emit('ADVISOR_MESSAGES_UPDATED', this.getMessages());
  }

  private addMessage(msg: Omit<AdvisorMessage, 'id' | 'timestamp'>) {
    const id = `${msg.category}_${msg.severity}_${Date.now()}`;
    // Deduplicate by message content
    const existing = Array.from(this.activeMessages.values()).find(m => m.message === msg.message);
    if (!existing) {
      this.activeMessages.set(id, {
        ...msg,
        id,
        timestamp: Date.now()
      });
      eventBus.emit('ADVISOR_MESSAGES_UPDATED', this.getMessages());
    }
  }

  // --- Phase 1: Deterministic Rule Engine ---
  private runDeterministicRules(): void {
    let homeless = 0;
    let unemployed = 0;
    let hungry = 0;
    let totalAlive = citizenData.getActiveCount();

    if (totalAlive === 0) return;

    for (let i = 0; i < MAX_CITIZENS; i++) {
      if (citizenData.isAlive[i] === 1) {
        if (citizenData.homeIds[i] === -1) homeless++;
        if (citizenData.workplaceIds[i] === -1) unemployed++;
        if (citizenData.hunger[i] < 20) hungry++;
      }
    }

    const homelessPercent = homeless / totalAlive;
    const unemployedPercent = unemployed / totalAlive;
    const hungryPercent = hungry / totalAlive;

    if (homelessPercent > 0.1) {
      this.addMessage({
        category: 'Construction',
        severity: homelessPercent > 0.3 ? 'critical' : 'high',
        message: `Housing Crisis: ${Math.round(homelessPercent * 100)}% of citizens are homeless!`,
        recommendation: 'Construct more residential zones immediately.'
      });
    }

    if (unemployedPercent > 0.15) {
      this.addMessage({
        category: 'Economy',
        severity: unemployedPercent > 0.3 ? 'critical' : 'high',
        message: `High Unemployment: ${Math.round(unemployedPercent * 100)}% of citizens lack jobs.`,
        recommendation: 'Build industrial, commercial, or agricultural workplaces.'
      });
    }

    if (hungryPercent > 0.2) {
      this.addMessage({
        category: 'Citizen',
        severity: 'critical',
        message: `Food Shortage: Citizens are starving!`,
        recommendation: 'Increase food production (Farms, Bakeries) or imports.'
      });
    }

    const govState = governmentService.getState();
    if (govState.taxRate > 0.25) {
      this.addMessage({
        category: 'Finance',
        severity: 'medium',
        message: 'High Taxes: Citizens are unhappy with the high tax rate.',
        recommendation: 'Consider lowering taxes to improve happiness and attract migrants.'
      });
    }
    
    if (economyService.getState().coins < 100 && economyService.getState().coins > -1) {
       this.addMessage({
        category: 'Finance',
        severity: 'high',
        message: 'Treasury Depleted: The city is running out of funds.',
        recommendation: 'Raise taxes, reduce policies, or export goods.'
      });
    }
  }

  // --- Phase 2: LLM Integration Stub ---
  public async runLLMAnalysis(): Promise<void> {
    // Collect context
    const context = `
      Population: ${citizenData.getActiveCount()}
      Treasury: ${economyService.getState().coins}
      Taxes: ${governmentService.getState().taxRate}
    `;
    
    console.log('[LLMProvider] Sending city state for AI analysis...', context);
    // Future integration point for Gemini / OpenAI
  }
}

export const advisorService = new AdvisorService();

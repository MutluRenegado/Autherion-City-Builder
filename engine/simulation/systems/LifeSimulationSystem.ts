/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { citizenData, MAX_CITIZENS } from '../../data/CitizenDataStore';
import { governmentService } from '../../../services/government';

export class LifeSimulationSystem extends System {
  
  // This simulates the daily life drain for citizens (hunger, energy)
  // We throttle this to run once per simulated in-game day (or every N ticks)
  private tickAccumulator = 0;
  private readonly TICKS_PER_DAY = 10; // For example purposes, 10 ticks = 1 day

  public update(dt: number, ecs: ECSManager): void {
    this.tickAccumulator += dt; // dt is 2.0s or so base
    
    // We run the macro simulation periodically
    if (this.tickAccumulator >= this.TICKS_PER_DAY) {
      this.tickAccumulator -= this.TICKS_PER_DAY;
      
      this.processDailyLife();
    }
  }

  private processDailyLife(): void {
    // Data-Oriented bulk processing!
    // We iterate exactly MAX_CITIZENS and only process if isAlive == 1
    
    // Get active Government States for dynamic modifiers
    const govState = governmentService.getState();
    const healthcareFunding = govState.budgets.healthcare; // 0.0 to 1.0
    const taxRate = govState.taxRate; // 0.0 to 1.0

    // High taxes drop happiness, low taxes boost it. Default 0.15 is neutral.
    const taxHappinessModifier = (0.15 - taxRate) * 10; 
    
    // Healthcare funding determines how much health decays when hungry.
    // 100% funding = lose 1 HP per tick. 0% funding = lose 5 HP per tick.
    const healthDecayPenalty = 5 - (healthcareFunding * 4);

    for (let i = 0; i < MAX_CITIZENS; i++) {
      if (citizenData.isAlive[i] === 1) {
        
        // 1. Hunger increases (value decreases)
        let hunger = citizenData.hunger[i] - 5; 
        if (hunger < 0) hunger = 0;
        citizenData.hunger[i] = hunger;

        // 2. Health impacts from hunger (factoring in healthcare funding)
        let health = citizenData.health[i];
        if (hunger < 20) {
          health -= healthDecayPenalty;
        } else if (hunger > 80 && health < 100) {
          health += (1 * (healthcareFunding + 0.5)); // Natural healing boosted by funding
        }
        if (health < 0) health = 0;
        if (health > 100) health = 100;
        citizenData.health[i] = health;

        // 3. Happiness impacts (factoring in tax rates)
        let happiness = citizenData.happiness[i];
        if (health < 50) happiness -= 2;
        if (citizenData.homeIds[i] === -1) happiness -= 5; // Homeless penalty
        if (citizenData.workplaceIds[i] === -1) happiness -= 2; // Unemployed penalty
        
        // Apply Global Tax sentiment
        happiness += taxHappinessModifier;

        if (happiness < 0) happiness = 0;
        if (happiness > 100) happiness = 100;
        citizenData.happiness[i] = happiness;


        // 4. Death check
        if (health <= 0) {
          citizenData.killCitizen(i);
        }
      }
    }

    // You could emit totalHappiness / totalAlive for city stats
  }
}

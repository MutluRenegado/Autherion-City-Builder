/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { economyService } from '../../../services/economy';
import { marketService } from '../../../services/market';
import { ECONOMY_CONFIG } from '../../../config/economy/economy.config';

export class ConsumptionSystem extends System {
  private timeSinceLastConsumption = 0;
  
  public update(dt: number, ecs: ECSManager): void {
    // Citizens consume goods every "Day" (let's say 24 seconds of real time for simulation)
    // For now, let's just trigger consumption every 10 seconds of simulation time
    this.timeSinceLastConsumption += dt;
    
    if (this.timeSinceLastConsumption >= 10.0) {
      this.timeSinceLastConsumption = 0;
      this.processConsumption(ecs);
    }
  }

  private processConsumption(ecs: ECSManager) {
    // In a real app we might fetch population from a dedicated PopulationService
    // For this simulation, we'll estimate based on total residential levels or from App state
    // To keep it clean, we'll just pull a hardcoded population reference or simulate it
    const estimatedPopulation = 100; // Defaulting for simple testing if not injected
    
    const { CITIZEN_CONSUMPTION } = ECONOMY_CONFIG.MARKET;
    
    let allNeedsMet = true;

    for (const [resourceId, amountPerCitizen] of Object.entries(CITIZEN_CONSUMPTION)) {
      const requiredAmount = Math.ceil(estimatedPopulation * amountPerCitizen);
      
      const consumed = marketService.removeResource(resourceId, requiredAmount);
      if (!consumed) {
        allNeedsMet = false;
        // The city goes hungry! In a fuller engine, happiness plummets
      }
    }

    if (allNeedsMet) {
      // Small tax bonus or happiness boost
      economyService.addCoins(Math.floor(estimatedPopulation * 0.1), 'citizen_taxes');
    }
  }
}

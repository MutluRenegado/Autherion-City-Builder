/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { BuildingComponent } from '../../ecs/components/BuildingComponent';
import { ProductionComponent } from '../../ecs/components/ProductionComponent';
import { WorkplaceComponent } from '../../ecs/components/WorkplaceComponent';
import { ECONOMY_CONFIG } from '../../../config/economy/economy.config';
import { marketService } from '../../../services/market';
import { appConfigService } from '../../../services/core/AppConfigService';
import { engine } from '../../EngineCore';
import { Season } from '../../subsystems/WeatherEngine';
import { BuildingType } from '../../../types';

export class ProductionSystem extends System {
  // We keep track of missing inputs so we don't spam notifications
  private previouslyMissingInputs = new Set<string>();

  public update(dt: number, ecs: ECSManager): void {
    // Note: dt is typically in seconds. Convert to ms for recipes
    const dtMs = dt * 1000;
    
    const buildings = ecs.query(BuildingComponent, ProductionComponent);

    for (const bId of buildings) {
      const bComp = ecs.getComponent(bId, BuildingComponent)!;
      const pComp = ecs.getComponent(bId, ProductionComponent)!;
      const wComp = ecs.getComponent(bId, WorkplaceComponent);

      if (!pComp.recipeId) continue;

      const recipe = ECONOMY_CONFIG.RECIPES[pComp.recipeId];
      if (!recipe) continue;

      // Calculate worker efficiency (if workplace exists)
      let workerEfficiency = 1.0;
      if (wComp && wComp.requiredWorkers > 0) {
        workerEfficiency = wComp.currentWorkers / wComp.requiredWorkers;
      }

      // Zero workers = zero production
      if (workerEfficiency <= 0 && wComp) {
        pComp.isHalted = true;
        continue;
      }

      // Seasonal modifiers
      let seasonEfficiency = 1.0;
      const season = engine.weatherEngine.getSeason();
      if (bComp.buildingType === BuildingType.Farm && season === Season.Winter) {
        seasonEfficiency = 0.2; // Farms produce 80% less in Winter
      } else if (bComp.buildingType === BuildingType.WaterPump && season === Season.Summer) {
        seasonEfficiency = 0.8; // Water pumps 20% less efficient in Summer (droughts)
      }

      // Adjust production speed by building efficiency, level, worker count, and season
      const effectiveDtMs = dtMs * bComp.efficiency * bComp.level * workerEfficiency * seasonEfficiency;
      
      // If we don't have progress yet, we need to try to pull inputs to start the batch
      if (pComp.progressMs === 0) {
        let hasAllInputs = true;
        let missingResource = null;

        for (const input of recipe.inputs) {
          if (marketService.getResource(input.resourceId) < input.amount) {
            hasAllInputs = false;
            missingResource = input.resourceId;
            break;
          }
        }

        if (!hasAllInputs) {
          pComp.isHalted = true;
          if (missingResource && !this.previouslyMissingInputs.has(missingResource)) {
            this.previouslyMissingInputs.add(missingResource);
            console.log(`Resource Shortage: Missing ${missingResource}`);
          }
          continue; // Wait for inputs to arrive in global inventory
        }

        // We have inputs, deduct them and start batch
        for (const input of recipe.inputs) {
          marketService.removeResource(input.resourceId, input.amount);
        }
        
        pComp.isHalted = false;
        if (missingResource) this.previouslyMissingInputs.delete(missingResource);
      }

      // We are producing...
      pComp.progressMs += effectiveDtMs;

      // Batch finished?
      if (pComp.progressMs >= recipe.productionTime) {
        // Push outputs to global inventory
        for (const output of recipe.outputs) {
          marketService.addResource(output.resourceId, output.amount);
        }
        
        // Reset progress for next batch
        pComp.progressMs = 0;
      }
    }
    
    // Simulate market price fluctuations every few ticks (since dt is frequent)
    // We'll throttle this to run approx every 10 simulated seconds
    if (Math.random() < dt / 10) {
      marketService.simulateMarketTick();
    }
  }
}

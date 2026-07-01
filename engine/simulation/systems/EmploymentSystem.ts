/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { WorkplaceComponent } from '../../ecs/components/WorkplaceComponent';
import { HousingComponent } from '../../ecs/components/HousingComponent';
import { citizenData, MAX_CITIZENS } from '../../data/CitizenDataStore';

export class EmploymentSystem extends System {
  
  private tickAccumulator = 0;
  private readonly TICK_INTERVAL = 5; // Run matchmaker every 5 dt ticks

  public update(dt: number, ecs: ECSManager): void {
    this.tickAccumulator += dt;
    if (this.tickAccumulator < this.TICK_INTERVAL) return;
    this.tickAccumulator -= this.TICK_INTERVAL;

    // 1. Gather all workplaces with open slots
    const workplaces = ecs.query(WorkplaceComponent);
    const openWorkplaces: Array<{ id: number; comp: WorkplaceComponent }> = [];
    
    for (const wpId of workplaces) {
      const comp = ecs.getComponent(wpId, WorkplaceComponent)!;
      if (comp.currentWorkers < comp.requiredWorkers) {
        openWorkplaces.push({ id: wpId, comp });
      }
    }

    // 2. Gather all housing with open capacity
    const housing = ecs.query(HousingComponent);
    const openHousing: Array<{ id: number; comp: HousingComponent }> = [];
    
    for (const hId of housing) {
      const comp = ecs.getComponent(hId, HousingComponent)!;
      if (comp.currentResidents < comp.capacity) {
        openHousing.push({ id: hId, comp });
      }
    }

    // 3. Match citizens
    // We scan citizens and assign if they are missing a job or home
    for (let i = 0; i < MAX_CITIZENS; i++) {
      if (citizenData.isAlive[i] === 1) {
        
        // Match Job
        if (citizenData.workplaceIds[i] === -1 && openWorkplaces.length > 0) {
          const target = openWorkplaces[openWorkplaces.length - 1];
          citizenData.workplaceIds[i] = target.id;
          citizenData.salaries[i] = target.comp.baseSalary;
          target.comp.currentWorkers++;
          target.comp.workerIds.add(i);
          
          if (target.comp.currentWorkers >= target.comp.requiredWorkers) {
            openWorkplaces.pop(); // Full, remove from open list
          }
        }

        // Match Housing
        if (citizenData.homeIds[i] === -1 && openHousing.length > 0) {
          const target = openHousing[openHousing.length - 1];
          citizenData.homeIds[i] = target.id;
          target.comp.currentResidents++;
          target.comp.residentIds.add(i);
          
          if (target.comp.currentResidents >= target.comp.capacity) {
            openHousing.pop(); // Full, remove from open list
          }
        }
      }
    }
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { CompanyComponent } from '../../ecs/components/CompanyComponent';
import { WorkplaceComponent } from '../../ecs/components/WorkplaceComponent';
import { ProductionComponent } from '../../ecs/components/ProductionComponent';
import { citizenData } from '../../data/CitizenDataStore';
import { eventBus } from '../../events/EventBus';
import { marketService } from '../../../services/market';

export class CompanySystem extends System {
  
  private tickAccumulator = 0;
  private readonly PAYDAY_INTERVAL = 10; // e.g. pay salaries every 10 ticks (or 1 day)

  public update(dt: number, ecs: ECSManager): void {
    this.tickAccumulator += dt;
    
    const isPayday = this.tickAccumulator >= this.PAYDAY_INTERVAL;
    if (isPayday) {
      this.tickAccumulator -= this.PAYDAY_INTERVAL;
    }

    const companies = ecs.query(CompanyComponent);
    
    for (const compId of companies) {
      const company = ecs.getComponent(compId, CompanyComponent)!;
      
      // Payday processing
      if (isPayday) {
        let totalPayroll = 0;
        
        // Sum salaries for all owned buildings
        company.ownedBuildings.forEach(bId => {
          const workplace = ecs.getComponent(bId, WorkplaceComponent);
          if (workplace) {
            const numWorkers = workplace.currentWorkers;
            const payroll = numWorkers * workplace.baseSalary;
            
            // Deduct from company
            company.treasury -= payroll;
            totalPayroll += payroll;
            
            // Add wealth to individual citizens (Data-Oriented)
            workplace.workerIds.forEach(citizenIndex => {
              if (citizenData.isAlive[citizenIndex] === 1) {
                citizenData.wealth[citizenIndex] += workplace.baseSalary;
              } else {
                // Ghost worker cleanup
                workplace.workerIds.delete(citizenIndex);
                workplace.currentWorkers--;
              }
            });
          }
        });

        // AI Company decisions: If running out of money, maybe fire people or shut down
        if (company.treasury < 0) {
          eventBus.emit('COMPANY_BANKRUPT', { id: compId, name: company.name });
          // In the future, this would trigger closing the company and liquidating assets
        }
      }
    }
  }
}

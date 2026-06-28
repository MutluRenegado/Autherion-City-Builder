/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../../ecs/System';
import { ECSManager } from '../../ecs/ECSManager';
import { BuildingComponent } from '../../ecs/components/BuildingComponent';
import { BuildingType } from '../../../types';
import { eventBus } from '../../events/EventBus';
import { economyService } from '../../../services/economy';

export interface BudgetAllocation {
  infrastructure: number; // Maintenance budget multiplier (0.5 - 1.5)
  services: number;       // Public service budget multiplier
}

export class EconomyEngine extends System {
  public taxRate: number = 0.10; // 10% base tax rate
  public budget: BudgetAllocation = {
    infrastructure: 1.0,
    services: 1.0,
  };

  public update(dt: number, ecs: ECSManager): void {
    const buildings = ecs.query(BuildingComponent);

    let grossIncome = 0;
    let operatingExpenses = 0;

    for (const bId of buildings) {
      const bComp = ecs.getComponent(bId, BuildingComponent)!;

      if (bComp.buildingType === BuildingType.Commercial) {
        grossIncome += 15 * bComp.level * this.taxRate * 10;
      } else if (bComp.buildingType === BuildingType.Industrial) {
        grossIncome += 40 * bComp.level * this.taxRate * 10;
      } else if (bComp.buildingType === BuildingType.Road) {
        operatingExpenses += 2 * this.budget.infrastructure; // Road upkeep
      } else if (bComp.buildingType === BuildingType.Park) {
        operatingExpenses += 5 * this.budget.services;      // Park maintenance
      }
    }

    const netCashflow = Math.round(grossIncome - operatingExpenses);

    if (netCashflow > 0) {
      economyService.addCoins(netCashflow, 'city_tax_cashflow');
    } else if (netCashflow < 0) {
      economyService.spendCoins(Math.abs(netCashflow), 'city_upkeep_expenses');
    }

    eventBus.emit('ECONOMY_FINANCIAL_TICK', {
      grossIncome,
      operatingExpenses,
      netCashflow,
      currentBalance: economyService.getState().coins
    });
  }
}

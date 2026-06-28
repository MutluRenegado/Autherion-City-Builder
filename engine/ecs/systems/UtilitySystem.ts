/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../System';
import { ECSManager } from '../ECSManager';
import { UtilityConsumerComponent } from '../components/UtilityConsumerComponent';
import { UtilityProviderComponent } from '../components/UtilityProviderComponent';
import { TransformComponent } from '../components/TransformComponent';
import { BuildingComponent } from '../components/BuildingComponent';
import { eventBus } from '../../events/EventBus';

export class UtilitySystem extends System {
  public update(dt: number, ecs: ECSManager): void {
    const consumers = ecs.query(UtilityConsumerComponent, TransformComponent);
    const providers = ecs.query(UtilityProviderComponent, TransformComponent);

    let totalPowerSupply = 0;
    let totalWaterSupply = 0;

    const powerProviders: { x: number; y: number; capacity: number; radius: number }[] = [];
    const waterProviders: { x: number; y: number; capacity: number; radius: number }[] = [];

    for (const pId of providers) {
      const pComp = ecs.getComponent(pId, UtilityProviderComponent)!;
      const tComp = ecs.getComponent(pId, TransformComponent)!;

      if (pComp.utilityType === 'POWER') {
        totalPowerSupply += pComp.capacity;
        powerProviders.push({ x: tComp.x, y: tComp.y, capacity: pComp.capacity, radius: pComp.radius });
      } else if (pComp.utilityType === 'WATER') {
        totalWaterSupply += pComp.capacity;
        waterProviders.push({ x: tComp.x, y: tComp.y, capacity: pComp.capacity, radius: pComp.radius });
      }
    }

    let poweredCount = 0;
    let wateredCount = 0;

    for (const cId of consumers) {
      const cComp = ecs.getComponent(cId, UtilityConsumerComponent)!;
      const tComp = ecs.getComponent(cId, TransformComponent)!;

      // Check distance to nearest power provider
      const hasPowerRadius = powerProviders.some(p => Math.hypot(p.x - tComp.x, p.y - tComp.y) <= p.radius);
      cComp.powered = hasPowerRadius && totalPowerSupply >= cComp.powerRequired;

      // Check distance to nearest water provider
      const hasWaterRadius = waterProviders.some(w => Math.hypot(w.x - tComp.x, w.y - tComp.y) <= w.radius);
      cComp.watered = hasWaterRadius && totalWaterSupply >= cComp.waterRequired;

      if (cComp.powered) poweredCount++;
      if (cComp.watered) wateredCount++;

      // Update building efficiency
      const bComp = ecs.getComponent(cId, BuildingComponent);
      if (bComp) {
        let eff = 1.0;
        if (!cComp.powered) eff *= 0.5;
        if (!cComp.watered) eff *= 0.5;
        bComp.efficiency = eff;
      }
    }

    eventBus.emit('UTILITY_GRID_UPDATED', {
      totalPowerSupply,
      totalWaterSupply,
      poweredBuildings: poweredCount,
      wateredBuildings: wateredCount,
    });
  }
}

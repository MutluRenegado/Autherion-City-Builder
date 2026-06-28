/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { System } from '../System';
import { ECSManager } from '../ECSManager';
import { CitizenComponent } from '../components/CitizenComponent';
import { BuildingComponent } from '../components/BuildingComponent';
import { TransformComponent } from '../components/TransformComponent';
import { BuildingType } from '../../../types';
import { eventBus } from '../../events/EventBus';

export class DemographicSystem extends System {
  private names: string[] = ['Alice', 'Bob', 'Charlie', 'Diana', 'Evan', 'Fiona', 'George', 'Hannah', 'Ian', 'Julia'];

  public update(dt: number, ecs: ECSManager): void {
    const citizens = ecs.query(CitizenComponent);
    const buildings = ecs.query(BuildingComponent, TransformComponent);

    let residentialCapacity = 0;
    const residentialEntities: number[] = [];

    // 1. Calculate capacity
    for (const bId of buildings) {
      const bComp = ecs.getComponent(bId, BuildingComponent)!;
      if (bComp.buildingType === BuildingType.Residential) {
        residentialCapacity += 5 * bComp.level; // 5 citizens per level
        residentialEntities.push(bId);
      }
    }

    // 2. Migration logic: Spawn new citizen if capacity > population
    if (citizens.length < residentialCapacity && residentialEntities.length > 0) {
      const randomName = this.names[Math.floor(Math.random() * this.names.length)] + ' ' + Math.floor(Math.random() * 100);
      const citizenComp = new CitizenComponent(randomName, 18 + Math.floor(Math.random() * 30));
      
      // Assign home
      citizenComp.homeEntityId = residentialEntities[Math.floor(Math.random() * residentialEntities.length)];
      
      ecs.createEntity(citizenComp);
      eventBus.emit('POPULATION_MUTATED', { totalPopulation: citizens.length + 1 });
    } else if (citizens.length > residentialCapacity && citizens.length > 0) {
      // Emigration logic: Despawn unhoused citizen
      const targetToRemove = citizens[citizens.length - 1];
      ecs.destroyEntity(targetToRemove);
      eventBus.emit('POPULATION_MUTATED', { totalPopulation: citizens.length - 1 });
    }
  }
}

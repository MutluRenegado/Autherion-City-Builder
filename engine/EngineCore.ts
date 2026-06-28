/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ECSManager } from './ecs/ECSManager';
import { World } from './world/World';
import { SimulationLoop } from './simulation/SimulationLoop';
import { eventBus, EventBus } from './events/EventBus';
import { DemographicSystem } from './ecs/systems/DemographicSystem';
import { EconomyEngine } from './simulation/systems/EconomyEngine';
import { UtilitySystem } from './ecs/systems/UtilitySystem';

export class EngineCore {
  private static instance: EngineCore;
  public readonly ecs: ECSManager;
  public readonly world: World;
  public readonly loop: SimulationLoop;
  public readonly events: EventBus;

  private constructor() {
    this.events = eventBus;
    this.ecs = new ECSManager();
    this.world = new World(2, 2); // 32x32 initial tiles
    this.loop = new SimulationLoop(2000, (dt) => this.onTick(dt));

    // Register systems
    this.ecs.addSystem(new DemographicSystem());
    this.ecs.addSystem(new EconomyEngine());
    this.ecs.addSystem(new UtilitySystem());
  }

  public static getInstance(): EngineCore {
    if (!EngineCore.instance) {
      EngineCore.instance = new EngineCore();
    }
    return EngineCore.instance;
  }

  private onTick(dt: number): void {
    // 1. Process ECS Systems
    this.ecs.update(dt);

    // 2. Emit engine status update for UI clients
    this.events.emit('ENGINE_STATE_UPDATED', {
      entityCount: this.ecs.getEntityCount(),
      tick: this.loop.getTickCount(),
    });
  }

  public start(): void {
    this.loop.start();
  }

  public stop(): void {
    this.loop.stop();
  }
}

export const engine = EngineCore.getInstance();

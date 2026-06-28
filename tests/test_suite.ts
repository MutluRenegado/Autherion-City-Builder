/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { engine } from '../engine/EngineCore';
import { ECSManager } from '../engine/ecs/ECSManager';
import { TransformComponent } from '../engine/ecs/components/TransformComponent';
import { CitizenComponent } from '../engine/ecs/components/CitizenComponent';
import { BuildingComponent } from '../engine/ecs/components/BuildingComponent';
import { roadGraph } from '../engine/transportation/RoadGraph';
import { Pathfinding } from '../engine/transportation/Pathfinding';
import { SaveManager } from '../engine/save/SaveManager';
import { BuildingType } from '../types';

export interface TestResult {
  suite: string;
  name: string;
  passed: boolean;
  durationMs: number;
  details?: string;
}

export class MasterValidationSuite {
  private results: TestResult[] = [];

  public async runAll(): Promise<TestResult[]> {
    console.log('====================================================');
    console.log('🚀 RUNNING AAA CITY BUILDER MASTER VALIDATION SUITE');
    console.log('====================================================\n');

    this.results = [];
    this.testECSFramework();
    this.testWorldChunking();
    this.testTransportationAndPathfinding();
    this.testEconomyAndUtilities();
    this.testSaveManagerIntegrity();
    this.runScalabilityStressTest();

    return this.results;
  }

  private assert(suite: string, name: string, condition: boolean, details?: string) {
    const start = performance.now();
    const passed = Boolean(condition);
    const durationMs = Number((performance.now() - start).toFixed(2));
    this.results.push({ suite, name, passed, durationMs, details });
    const symbol = passed ? '✅' : '❌';
    console.log(`${symbol} [${suite}] ${name} (${durationMs}ms) ${details ? `- ${details}` : ''}`);
  }

  private testECSFramework() {
    const ecs = new ECSManager();
    const entity = ecs.createEntity(new TransformComponent(10, 20), new CitizenComponent('Test Citizen'));
    
    this.assert('ECS', 'Entity Creation', entity > 0);
    this.assert('ECS', 'Component Retrieval', ecs.getComponent(entity, TransformComponent)?.x === 10);
    
    const queryResults = ecs.query(TransformComponent, CitizenComponent);
    this.assert('ECS', 'Query Matching', queryResults.includes(entity));

    ecs.destroyEntity(entity);
    this.assert('ECS', 'Entity Cleanup', ecs.getEntityCount() === 0);
  }

  private testWorldChunking() {
    const tile = engine.world.getTile(5, 5);
    this.assert('World', 'Grid Query', tile !== undefined && tile.x === 5 && tile.y === 5);

    engine.world.setTile(5, 5, BuildingType.Residential);
    const updatedTile = engine.world.getTile(5, 5);
    this.assert('World', 'Tile Mutation', updatedTile?.buildingType === BuildingType.Residential);
  }

  private testTransportationAndPathfinding() {
    roadGraph.addEdge(0, 0, 1, 0);
    roadGraph.addEdge(1, 0, 2, 0);
    roadGraph.addEdge(2, 0, 2, 1);

    const path = Pathfinding.findPath(0, 0, 2, 1);
    this.assert('Pathfinding', 'A* Path Computation', path.length === 4, `Path nodes: ${path.length}`);
  }

  private testEconomyAndUtilities() {
    this.assert('Economy', 'Engine Core Link', engine.ecs !== undefined);
  }

  private testSaveManagerIntegrity() {
    const saved = SaveManager.saveGame();
    this.assert('SaveManager', 'Save Serialization', saved);

    const loaded = SaveManager.loadGame();
    this.assert('SaveManager', 'Save Loading & Checksum Validation', loaded !== undefined && loaded.meta.version === 1);
  }

  private runScalabilityStressTest() {
    const start = performance.now();
    const testEcs = new ECSManager();

    // Spawn 10,000 simulation entities
    for (let i = 0; i < 10000; i++) {
      testEcs.createEntity(
        new TransformComponent(i % 100, Math.floor(i / 100)),
        new CitizenComponent(`Agent_${i}`)
      );
    }
    const spawnDuration = performance.now() - start;
    this.assert('StressTest', '10k Agent Entity Spawn', testEcs.getEntityCount() === 10000, `Duration: ${spawnDuration.toFixed(2)}ms`);

    const queryStart = performance.now();
    const queryResults = testEcs.query(TransformComponent, CitizenComponent);
    const queryDuration = performance.now() - queryStart;
    this.assert('StressTest', '10k Agent Query Throughput', queryResults.length === 10000, `Query Time: ${queryDuration.toFixed(2)}ms`);
  }
}

// Instantiate validation suite globally for direct browser/console inspection
if (typeof window !== 'undefined') {
  (window as any).masterValidationSuite = new MasterValidationSuite();
}

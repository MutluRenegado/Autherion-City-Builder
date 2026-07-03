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
import { ProductionSystem } from './simulation/systems/ProductionSystem';
import { ConsumptionSystem } from './simulation/systems/ConsumptionSystem';
import { LifeSimulationSystem } from './simulation/systems/LifeSimulationSystem';
import { EmploymentSystem } from './simulation/systems/EmploymentSystem';
import { CompanySystem } from './simulation/systems/CompanySystem';
import { UtilitySystem } from './ecs/systems/UtilitySystem';
import { dataManager } from './data/DataManager';
import { storytellerService } from './storyteller/StorytellerService';

// Import 18 Modular Subsystems
import { IEngineModule } from './interfaces/IEngineModule';
import { WorldEngine } from './subsystems/WorldEngine';
import { TerrainEngine } from './subsystems/TerrainEngine';
import { ChunkEngine } from './subsystems/ChunkEngine';
import { RenderEngine } from './subsystems/RenderEngine';
import { LightingEngine } from './subsystems/LightingEngine';
import { WeatherEngine } from './subsystems/WeatherEngine';
import { CameraEngine } from './subsystems/CameraEngine';
import { BuildingEngine } from './subsystems/BuildingEngine';
import { EconomySubsystem } from './subsystems/EconomySubsystem';
import { PopulationEngine } from './subsystems/PopulationEngine';
import { AIEngine } from './subsystems/AIEngine';
import { PathfindingEngine } from './subsystems/PathfindingEngine';
import { AnimationEngine } from './subsystems/AnimationEngine';
import { AudioEngine } from './subsystems/AudioEngine';
import { SaveEngineModule } from './subsystems/SaveEngineModule';
import { CloudEngine } from './subsystems/CloudEngine';
import { InputEngine } from './subsystems/InputEngine';
import { UIEngine } from './subsystems/UIEngine';

export class EngineCore {
  private static instance: EngineCore;
  public readonly ecs: ECSManager;
  public readonly world: World;
  public readonly loop: SimulationLoop;
  public readonly events: EventBus;

  // 18 Modular Engine Subsystems
  public readonly subsystems: Map<string, IEngineModule> = new Map();
  public readonly worldEngine: WorldEngine;
  public readonly terrainEngine: TerrainEngine;
  public readonly chunkEngine: ChunkEngine;
  public readonly renderEngine: RenderEngine;
  public readonly lightingEngine: LightingEngine;
  public readonly weatherEngine: WeatherEngine;
  public readonly cameraEngine: CameraEngine;
  public readonly buildingEngine: BuildingEngine;
  public readonly economySubsystem: EconomySubsystem;
  public readonly populationEngine: PopulationEngine;
  public readonly aiEngine: AIEngine;
  public readonly pathfindingEngine: PathfindingEngine;
  public readonly animationEngine: AnimationEngine;
  public readonly audioEngine: AudioEngine;
  public readonly saveEngineModule: SaveEngineModule;
  public readonly cloudEngine: CloudEngine;
  public readonly inputEngine: InputEngine;
  public readonly uiEngine: UIEngine;

  private constructor() {
    this.events = eventBus;
    this.ecs = new ECSManager();
    this.world = new World(2, 2); // 32x32 initial tiles
    this.loop = new SimulationLoop(2000, (dt) => this.onTick(dt));

    // Register legacy ECS systems
    this.ecs.addSystem(new DemographicSystem());
    this.ecs.addSystem(new EconomyEngine());
    this.ecs.addSystem(new ProductionSystem());
    this.ecs.addSystem(new ConsumptionSystem());
    this.ecs.addSystem(new LifeSimulationSystem());
    this.ecs.addSystem(new EmploymentSystem());
    this.ecs.addSystem(new CompanySystem());
    this.ecs.addSystem(new UtilitySystem());

    // Instantiate 18 Modular Engine Subsystems
    this.worldEngine = new WorldEngine();
    this.terrainEngine = new TerrainEngine();
    this.chunkEngine = new ChunkEngine();
    this.renderEngine = new RenderEngine();
    this.lightingEngine = new LightingEngine();
    this.weatherEngine = new WeatherEngine();
    this.cameraEngine = new CameraEngine();
    this.buildingEngine = new BuildingEngine();
    this.economySubsystem = new EconomySubsystem();
    this.populationEngine = new PopulationEngine();
    this.aiEngine = new AIEngine();
    this.pathfindingEngine = new PathfindingEngine();
    this.animationEngine = new AnimationEngine();
    this.audioEngine = new AudioEngine();
    this.saveEngineModule = new SaveEngineModule();
    this.cloudEngine = new CloudEngine();
    this.inputEngine = new InputEngine();
    this.uiEngine = new UIEngine();

    const modules: IEngineModule[] = [
      this.worldEngine,
      this.terrainEngine,
      this.chunkEngine,
      this.renderEngine,
      this.lightingEngine,
      this.weatherEngine,
      this.cameraEngine,
      this.buildingEngine,
      this.economySubsystem,
      this.populationEngine,
      this.aiEngine,
      this.pathfindingEngine,
      this.animationEngine,
      this.audioEngine,
      this.saveEngineModule,
      this.cloudEngine,
      this.inputEngine,
      this.uiEngine,
    ];

    modules.forEach((mod) => this.subsystems.set(mod.name, mod));
  }

  public static getInstance(): EngineCore {
    if (!EngineCore.instance) {
      EngineCore.instance = new EngineCore();
    }
    return EngineCore.instance;
  }

  public async init(): Promise<void> {
    console.log('[EngineCore] Starting init...');
    await dataManager.loadAllData();
    console.log('[EngineCore] dataManager loaded, initializing storyteller...');
    storytellerService.initialize();
    for (const mod of this.subsystems.values()) {
      await mod.init();
    }
    console.log('[EngineCore] modular subsystems initialized.');
  }

  private onTick(dt: number): void {
    // 1. Update modular subsystems
    for (const mod of this.subsystems.values()) {
      if (mod.update) {
        mod.update(dt);
      }
    }

    // 2. Process ECS Systems
    this.ecs.update(dt);

    // 3. Emit engine status update for UI clients
    this.events.emit('ENGINE_STATE_UPDATED', {
      entityCount: this.ecs.getEntityCount(),
      tick: this.loop.getTickCount(),
    });
  }

  public start(): void {
    console.log('[EngineCore] start called.');
    this.init().then(() => {
      console.log('[DEBUG_FLOW] GAME_STARTED emitted');
      console.log('[Storyteller] GAME_STARTED emitted');
      this.loop.start();
      eventBus.emit('GAME_STARTED');
    });
  }

  public stop(): void {
    console.log('[EngineCore] stop called.');
    this.loop.stop();
  }
}

export const engine = EngineCore.getInstance();

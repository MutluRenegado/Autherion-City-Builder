/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, ComponentClass, EntityID } from './Component';
import { System } from './System';

export class ECSManager {
  private nextEntityID: EntityID = 1;
  private activeEntities: Set<EntityID> = new Set();
  private entityPool: EntityID[] = [];

  // Map of ComponentTypeString -> Map<EntityID, ComponentInstance>
  private componentStores: Map<string, Map<EntityID, Component>> = new Map();

  // Active systems in processing order
  private systems: System[] = [];

  // Query caches for fast lookup
  private queryCache: Map<string, EntityID[]> = new Map();
  private cacheDirty: boolean = true;

  /**
   * Create a new entity with optional initial components.
   */
  public createEntity(...components: Component[]): EntityID {
    let id: EntityID;
    if (this.entityPool.length > 0) {
      id = this.entityPool.pop()!;
    } else {
      id = this.nextEntityID++;
    }

    this.activeEntities.add(id);

    for (const comp of components) {
      this.addComponent(id, comp);
    }

    this.cacheDirty = true;
    return id;
  }

  /**
   * Destroy an entity and purge all attached components.
   */
  public destroyEntity(id: EntityID): void {
    if (!this.activeEntities.has(id)) return;

    this.componentStores.forEach(store => {
      store.delete(id);
    });

    this.activeEntities.delete(id);
    this.entityPool.push(id);
    this.cacheDirty = true;
  }

  public clearEntities(): void {
    const ids = Array.from(this.activeEntities);
    for (const id of ids) {
      this.destroyEntity(id);
    }
  }

  /**
   * Attach a component to an entity.
   */
  public addComponent(id: EntityID, component: Component): void {
    if (!this.activeEntities.has(id)) return;

    const type = component._type;
    if (!this.componentStores.has(type)) {
      this.componentStores.set(type, new Map());
    }

    this.componentStores.get(type)!.set(id, component);
    this.cacheDirty = true;
  }

  /**
   * Remove a component from an entity.
   */
  public removeComponent<T extends Component>(id: EntityID, componentClass: ComponentClass<T>): void {
    const type = componentClass.name;
    const store = this.componentStores.get(type);
    if (store && store.has(id)) {
      store.delete(id);
      this.cacheDirty = true;
    }
  }

  /**
   * Retrieve a specific component from an entity.
   */
  public getComponent<T extends Component>(id: EntityID, componentClass: ComponentClass<T>): T | undefined {
    const type = componentClass.name;
    const store = this.componentStores.get(type);
    return store ? (store.get(id) as T) : undefined;
  }

  /**
   * Check if entity has a specific component.
   */
  public hasComponent<T extends Component>(id: EntityID, componentClass: ComponentClass<T>): boolean {
    const type = componentClass.name;
    const store = this.componentStores.get(type);
    return store ? store.has(id) : false;
  }

  /**
   * Query entities that possess all specified component classes.
   */
  public query(...componentClasses: ComponentClass[]): EntityID[] {
    const key = componentClasses.map(c => c.name).sort().join('&');
    if (!this.cacheDirty && this.queryCache.has(key)) {
      return this.queryCache.get(key)!;
    }

    if (componentClasses.length === 0) {
      const all = Array.from(this.activeEntities);
      this.queryCache.set(key, all);
      return all;
    }

    // Sort by smallest store for efficiency
    const sortedClasses = [...componentClasses].sort((a, b) => {
      const sizeA = this.componentStores.get(a.name)?.size ?? 0;
      const sizeB = this.componentStores.get(b.name)?.size ?? 0;
      return sizeA - sizeB;
    });

    const firstStore = this.componentStores.get(sortedClasses[0].name);
    if (!firstStore) {
      this.queryCache.set(key, []);
      return [];
    }

    const matching: EntityID[] = [];
    firstStore.forEach((_, id) => {
      let match = true;
      for (let i = 1; i < sortedClasses.length; i++) {
        const store = this.componentStores.get(sortedClasses[i].name);
        if (!store || !store.has(id)) {
          match = false;
          break;
        }
      }
      if (match) {
        matching.push(id);
      }
    });

    this.queryCache.set(key, matching);
    return matching;
  }

  /**
   * Register a system into the processing pipeline.
   */
  public addSystem(system: System): void {
    this.systems.push(system);
    if (system.init) {
      system.init(this);
    }
  }

  /**
   * Update all registered systems in sequential order.
   */
  public update(dt: number): void {
    if (this.cacheDirty) {
      this.queryCache.clear();
      this.cacheDirty = false;
    }

    for (let i = 0; i < this.systems.length; i++) {
      if (this.systems[i].enabled) {
        this.systems[i].update(dt, this);
      }
    }
  }

  public getEntityCount(): number {
    return this.activeEntities.size;
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ECSManager } from './ECSManager';

export abstract class System {
  public enabled: boolean = true;

  /**
   * Called once when system is added to the ECS Manager.
   */
  public init?(ecs: ECSManager): void;

  /**
   * Called on every simulation tick.
   * @param dt Delta time in seconds.
   * @param ecs Reference to ECS Manager.
   */
  public abstract update(dt: number, ecs: ECSManager): void;

  /**
   * Cleanup method when system is removed.
   */
  public destroy?(): void;
}

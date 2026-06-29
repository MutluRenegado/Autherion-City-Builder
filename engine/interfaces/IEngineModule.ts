/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface IEngineModule {
  name: string;
  init(): Promise<void> | void;
  update?(dt: number): void;
  render?(ctx: CanvasRenderingContext2D): void;
  destroy?(): void;
}

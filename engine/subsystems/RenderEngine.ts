/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';
import { RenderPipeline } from '../rendering/RenderPipeline';

export class RenderEngine implements IEngineModule {
  public name = 'RenderEngine';
  public readonly pipeline: RenderPipeline;

  constructor() {
    this.pipeline = new RenderPipeline();
  }

  public async init(): Promise<void> {
    console.log('[RenderEngine] Multi-pass render engine orchestrator online.');
  }

  public render(ctx: CanvasRenderingContext2D): void {
    this.pipeline.render(ctx);
  }
}

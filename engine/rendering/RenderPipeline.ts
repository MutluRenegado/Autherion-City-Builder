/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum RenderLayer {
  Terrain = 0,
  Roads = 1,
  Water = 2,
  Vegetation = 3,
  Buildings = 4,
  Citizens = 5,
  Effects = 6,
  Weather = 7,
  Lighting = 8,
  UI = 9,
  Debug = 10,
}

export type LayerRenderCallback = (ctx: CanvasRenderingContext2D) => void;

export class RenderPipeline {
  private layers: Map<RenderLayer, LayerRenderCallback[]> = new Map();

  constructor() {
    Object.values(RenderLayer).forEach((val) => {
      if (typeof val === 'number') {
        this.layers.set(val, []);
      }
    });
  }

  public registerCallback(layer: RenderLayer, callback: LayerRenderCallback): void {
    const callbacks = this.layers.get(layer);
    if (callbacks) {
      callbacks.push(callback);
    }
  }

  public clearLayerCallbacks(): void {
    this.layers.forEach((callbacks) => (callbacks.length = 0));
  }

  public render(ctx: CanvasRenderingContext2D): void {
    for (let i = 0; i <= 10; i++) {
      const callbacks = this.layers.get(i as RenderLayer);
      if (callbacks) {
        callbacks.forEach((cb) => cb(ctx));
      }
    }
  }
}

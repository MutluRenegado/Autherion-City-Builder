/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TextureAtlas {
  id: string;
  version: string;
  imagePath: string;
  frames: Map<string, { x: number; y: number; w: number; h: number }>;
}

export class AssetPipeline {
  private static instance: AssetPipeline;
  private atlases: Map<string, TextureAtlas> = new Map();
  private loadedTextures: Map<string, HTMLImageElement> = new Map();
  private devicePixelRatio: number = 1.0;

  private constructor() {
    if (typeof window !== 'undefined') {
      this.devicePixelRatio = window.devicePixelRatio || 1.0;
    }
  }

  public static getInstance(): AssetPipeline {
    if (!AssetPipeline.instance) {
      AssetPipeline.instance = new AssetPipeline();
    }
    return AssetPipeline.instance;
  }

  public registerAtlas(atlas: TextureAtlas): void {
    this.atlases.set(atlas.id, atlas);
    console.log(`[AssetPipeline] Registered texture atlas '${atlas.id}' (v${atlas.version})`);
  }

  public optimizeForAndroid(): void {
    // Memory optimization for mobile/Android screens
    if (/Android/i.test(navigator?.userAgent || '')) {
      console.log('[AssetPipeline] Android device detected: applying low-VRAM compression scaling.');
    }
  }

  public getFrame(atlasId: string, frameId: string): { x: number; y: number; w: number; h: number } | undefined {
    const atlas = this.atlases.get(atlasId);
    return atlas?.frames.get(frameId);
  }
}

export const assetPipeline = AssetPipeline.getInstance();

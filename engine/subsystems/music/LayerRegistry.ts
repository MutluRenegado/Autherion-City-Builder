/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicLayer } from './MusicLayer';

export class LayerRegistry {
  private activeLayers: Set<MusicLayer> = new Set([
    MusicLayer.Strings,
    MusicLayer.LowDrones,
    MusicLayer.Woodwinds
  ]);

  public getActiveLayers(): Set<MusicLayer> {
    return this.activeLayers;
  }

  public setLayers(layers: MusicLayer[] | Set<MusicLayer>): void {
    this.activeLayers = new Set(layers);
    console.log('[LayerRegistry] Active layers updated:', Array.from(this.activeLayers));
  }

  public enableLayer(layer: MusicLayer): void {
    this.activeLayers.add(layer);
  }

  public disableLayer(layer: MusicLayer): void {
    this.activeLayers.delete(layer);
  }

  /**
   * Translates active layers into a Web Audio BiquadFilter frequency cutoff.
   * Less layers/no percussion/no brass results in a lower cutoff (lowpass).
   */
  public calculateFilterCutoff(): number {
    let cutoff = 20000; // default fully open

    const hasBrass = this.activeLayers.has(MusicLayer.Brass);
    const hasPercussion = this.activeLayers.has(MusicLayer.Percussion);
    const hasChoir = this.activeLayers.has(MusicLayer.Choir);

    if (!hasBrass && !hasPercussion) {
      cutoff = hasChoir ? 3000 : 1000;
    }

    if (this.activeLayers.size === 1 && (this.activeLayers.has(MusicLayer.LowDrones) || this.activeLayers.has(MusicLayer.AmbientWind))) {
      cutoff = 350;
    }

    return cutoff;
  }
}

export const layerRegistry = new LayerRegistry();

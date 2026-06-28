/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingType, Grid, TileData } from '../../types';
import { Chunk, CHUNK_SIZE } from './Chunk';
import { eventBus } from '../events/EventBus';

export class World {
  private chunks: Map<string, Chunk> = new Map();
  private activeWidthChunks: number = 2;  // Default 2x2 chunks = 32x32 tiles
  private activeHeightChunks: number = 2;

  constructor(initialWidthChunks: number = 2, initialHeightChunks: number = 2) {
    this.activeWidthChunks = initialWidthChunks;
    this.activeHeightChunks = initialHeightChunks;
    this.initializeChunks();
  }

  private getChunkKey(chunkX: number, chunkY: number): string {
    return `${chunkX}:${chunkY}`;
  }

  public initializeChunks(): void {
    for (let cy = 0; cy < this.activeHeightChunks; cy++) {
      for (let cx = 0; cx < this.activeWidthChunks; cx++) {
        const key = this.getChunkKey(cx, cy);
        if (!this.chunks.has(key)) {
          this.chunks.set(key, new Chunk(cx, cy));
        }
      }
    }
  }

  public getTile(x: number, y: number): TileData | undefined {
    const cx = Math.floor(x / CHUNK_SIZE);
    const cy = Math.floor(y / CHUNK_SIZE);
    const chunk = this.chunks.get(this.getChunkKey(cx, cy));
    if (!chunk) return undefined;

    const localX = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const localY = ((y % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    return chunk.getTile(localX, localY);
  }

  public setTile(x: number, y: number, buildingType: BuildingType): boolean {
    const cx = Math.floor(x / CHUNK_SIZE);
    const cy = Math.floor(y / CHUNK_SIZE);
    const chunk = this.chunks.get(this.getChunkKey(cx, cy));
    if (!chunk) return false;

    const localX = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const localY = ((y % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const changed = chunk.setTile(localX, localY, buildingType);

    if (changed) {
      eventBus.emit('TILE_CHANGED', { x, y, buildingType });
    }
    return changed;
  }

  /**
   * Returns a contiguous 2D Grid array compatible with legacy UI & components.
   */
  public toGrid(): Grid {
    const totalWidth = this.activeWidthChunks * CHUNK_SIZE;
    const totalHeight = this.activeHeightChunks * CHUNK_SIZE;
    const grid: Grid = [];

    for (let y = 0; y < totalHeight; y++) {
      const row: TileData[] = [];
      for (let x = 0; x < totalWidth; x++) {
        row.push(this.getTile(x, y) || { x, y, buildingType: BuildingType.None });
      }
      grid.push(row);
    }
    return grid;
  }

  public getWidth(): number {
    return this.activeWidthChunks * CHUNK_SIZE;
  }

  public getHeight(): number {
    return this.activeHeightChunks * CHUNK_SIZE;
  }

  public getChunks(): Chunk[] {
    return Array.from(this.chunks.values());
  }
}

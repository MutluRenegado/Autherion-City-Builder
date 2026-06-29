/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import { ChunkData, Grid, TileData } from '../types';
import { GRID_SIZE, CHUNK_SIZE } from '../constants';

export class ChunkManager {
  private activeChunks: Set<string> = new Set();

  public getChunkKey(chunkX: number, chunkY: number): string {
    return `chunk_${chunkX}_${chunkY}`;
  }

  public getChunkCoordsForTile(x: number, y: number): { chunkX: number; chunkY: number; chunkKey: string } {
    const chunkX = Math.floor(x / CHUNK_SIZE);
    const chunkY = Math.floor(y / CHUNK_SIZE);
    return { chunkX, chunkY, chunkKey: this.getChunkKey(chunkX, chunkY) };
  }

  /**
   * Calculates which 10x10 chunks are currently active/visible based on camera center target.
   * Streaming radius defines how many surrounding chunks around camera focus are kept loaded.
   */
  public getActiveChunkKeys(cameraWorldX: number, cameraWorldZ: number, streamingRadiusChunks: number = 3): Set<string> {
    // Convert 3D world coords back to grid coordinates (gridToWorld maps x -> x - WORLD_OFFSET)
    const worldOffset = GRID_SIZE / 2 - 0.5;
    const gridX = Math.round(cameraWorldX + worldOffset);
    const gridY = Math.round(cameraWorldZ + worldOffset);

    const centerChunkX = Math.floor(Math.max(0, Math.min(GRID_SIZE - 1, gridX)) / CHUNK_SIZE);
    const centerChunkY = Math.floor(Math.max(0, Math.min(GRID_SIZE - 1, gridY)) / CHUNK_SIZE);

    const totalChunks = Math.ceil(GRID_SIZE / CHUNK_SIZE);
    const newActiveChunks = new Set<string>();

    for (let cy = centerChunkY - streamingRadiusChunks; cy <= centerChunkY + streamingRadiusChunks; cy++) {
      for (let cx = centerChunkX - streamingRadiusChunks; cx <= centerChunkX + streamingRadiusChunks; cx++) {
        if (cx >= 0 && cx < totalChunks && cy >= 0 && cy < totalChunks) {
          newActiveChunks.add(this.getChunkKey(cx, cy));
        }
      }
    }

    this.activeChunks = newActiveChunks;
    return newActiveChunks;
  }

  public isTileInActiveChunk(x: number, y: number): boolean {
    const { chunkKey } = this.getChunkCoordsForTile(x, y);
    return this.activeChunks.has(chunkKey);
  }
}

export const chunkManager = new ChunkManager();

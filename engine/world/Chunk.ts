/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingType, TileData } from '../../types';

export const CHUNK_SIZE = 16;

export class Chunk {
  public readonly chunkX: number;
  public readonly chunkY: number;
  public tiles: TileData[][];
  public isDirty: boolean = true;

  constructor(chunkX: number, chunkY: number) {
    this.chunkX = chunkX;
    this.chunkY = chunkY;
    this.tiles = [];

    const startX = chunkX * CHUNK_SIZE;
    const startY = chunkY * CHUNK_SIZE;

    for (let y = 0; y < CHUNK_SIZE; y++) {
      const row: TileData[] = [];
      for (let x = 0; x < CHUNK_SIZE; x++) {
        row.push({
          x: startX + x,
          y: startY + y,
          buildingType: BuildingType.None,
        });
      }
      this.tiles.push(row);
    }
  }

  public getTile(localX: number, localY: number): TileData | undefined {
    if (localX < 0 || localX >= CHUNK_SIZE || localY < 0 || localY >= CHUNK_SIZE) {
      return undefined;
    }
    return this.tiles[localY][localX];
  }

  public setTile(localX: number, localY: number, buildingType: BuildingType): boolean {
    if (localX < 0 || localX >= CHUNK_SIZE || localY < 0 || localY >= CHUNK_SIZE) {
      return false;
    }
    if (this.tiles[localY][localX].buildingType !== buildingType) {
      this.tiles[localY][localX].buildingType = buildingType;
      this.isDirty = true;
      return true;
    }
    return false;
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export class HousingComponent implements Component {
  public readonly _type = 'HousingComponent';
  
  public capacity: number;
  public currentResidents: number = 0;
  public quality: number; // 1-100, affects happiness
  
  // A list of citizen IDs (index in CitizenDataStore) that live here
  public residentIds: Set<number> = new Set();

  constructor(capacity: number, quality: number = 50) {
    this.capacity = capacity;
    this.quality = quality;
  }
}

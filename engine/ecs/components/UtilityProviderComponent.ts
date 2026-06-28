/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export type UtilityType = 'POWER' | 'WATER' | 'SEWAGE';

export class UtilityProviderComponent implements Component {
  public readonly _type = 'UtilityProviderComponent';
  public utilityType: UtilityType;
  public capacity: number;
  public radius: number; // Grid radius of distribution coverage

  constructor(utilityType: UtilityType, capacity: number = 500, radius: number = 15) {
    this.utilityType = utilityType;
    this.capacity = capacity;
    this.radius = radius;
  }
}

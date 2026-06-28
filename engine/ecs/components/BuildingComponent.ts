/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';
import { BuildingType } from '../../../types';

export class BuildingComponent implements Component {
  public readonly _type = 'BuildingComponent';
  public buildingType: BuildingType;
  public level: number = 1;
  public efficiency: number = 1.0; // 0.0 to 1.0 based on utilities and services

  constructor(buildingType: BuildingType, level: number = 1) {
    this.buildingType = buildingType;
    this.level = level;
  }
}

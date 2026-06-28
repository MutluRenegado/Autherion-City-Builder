/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export class UtilityConsumerComponent implements Component {
  public readonly _type = 'UtilityConsumerComponent';
  public powerRequired: number = 10; // MW
  public waterRequired: number = 10; // L/min
  public powered: boolean = false;
  public watered: boolean = false;

  constructor(powerRequired: number = 10, waterRequired: number = 10) {
    this.powerRequired = powerRequired;
    this.waterRequired = waterRequired;
  }
}

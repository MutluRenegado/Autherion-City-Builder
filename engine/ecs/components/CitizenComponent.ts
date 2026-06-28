/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, EntityID } from '../Component';

export type CitizenState = 'IDLE' | 'COMMUTING_TO_WORK' | 'WORKING' | 'COMMUTING_HOME' | 'SHOPPING';

export class CitizenComponent implements Component {
  public readonly _type = 'CitizenComponent';
  public name: string;
  public age: number;
  public happiness: number = 80; // 0 - 100
  public health: number = 100;    // 0 - 100
  public homeEntityId?: EntityID;
  public workEntityId?: EntityID;
  public state: CitizenState = 'IDLE';

  constructor(name: string, age: number = 25) {
    this.name = name;
    this.age = age;
  }
}

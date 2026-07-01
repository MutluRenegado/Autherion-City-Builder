/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, EntityID } from '../Component';

export class CompanyComponent implements Component {
  public readonly _type = 'CompanyComponent';
  
  public name: string;
  public treasury: number;
  public ownedBuildings: Set<EntityID> = new Set();
  
  // High-level AI parameters
  public expansionDrive: number; // 0-100
  public riskTolerance: number; // 0-100
  
  constructor(name: string, initialCapital: number = 10000) {
    this.name = name;
    this.treasury = initialCapital;
    
    this.expansionDrive = Math.random() * 100;
    this.riskTolerance = Math.random() * 100;
  }
}

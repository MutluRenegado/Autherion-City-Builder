/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export class ProductionComponent implements Component {
  public readonly _type = 'ProductionComponent';
  
  public recipeId: string;
  public progressMs: number = 0; // Milliseconds accumulated towards production
  public isHalted: boolean = false; // True if waiting for global inputs or full global storage

  constructor(recipeId: string) {
    this.recipeId = recipeId;
  }
}

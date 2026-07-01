/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export class WorkplaceComponent implements Component {
  public readonly _type = 'WorkplaceComponent';
  
  public requiredWorkers: number;
  public currentWorkers: number = 0;
  public baseSalary: number;
  public companyId?: string; // Links to future CompanyManager
  
  // A list of citizen IDs (index in CitizenDataStore) that work here
  public workerIds: Set<number> = new Set();

  constructor(requiredWorkers: number, baseSalary: number = 50) {
    this.requiredWorkers = requiredWorkers;
    this.baseSalary = baseSalary;
  }
}

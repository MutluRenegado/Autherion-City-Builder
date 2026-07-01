/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '../Component';

export class LogisticsComponent implements Component {
  public readonly _type = 'LogisticsComponent';
  
  public storageCapacity: number;
  public localInventory: Record<string, number> = {};
  public pendingDeliveries: Array<{
    resourceId: string;
    amount: number;
    sourceId?: string; // ECS entity ID of origin
    destinationId?: string; // ECS entity ID of destination
    etaMs: number;
  }> = [];

  constructor(storageCapacity: number = 100) {
    this.storageCapacity = storageCapacity;
  }
}

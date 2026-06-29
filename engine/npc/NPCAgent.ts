/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NPCRole, CitizenNPC } from '../subsystems/PopulationEngine';

export class NPCAgent {
  public data: CitizenNPC;

  constructor(data: CitizenNPC) {
    this.data = data;
  }

  public updateBehavior(dt: number): void {
    // Shared state machine for citizen AI
  }
}

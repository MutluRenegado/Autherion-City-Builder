/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PopulationEngine } from '../subsystems/PopulationEngine';
import { NPCAgent } from './NPCAgent';

export class CitizenManager {
  private populationEngine: PopulationEngine;
  private agents: Map<string, NPCAgent> = new Map();

  constructor(populationEngine: PopulationEngine) {
    this.populationEngine = populationEngine;
  }

  public tickAgents(dt: number): void {
    const npcs = this.populationEngine.getCitizens();
    npcs.forEach((npc) => {
      let agent = this.agents.get(npc.id);
      if (!agent) {
        agent = new NPCAgent(npc);
        this.agents.set(npc.id, agent);
      }
      agent.updateBehavior(dt);
    });
  }
}

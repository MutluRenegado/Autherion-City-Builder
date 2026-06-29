/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IEngineModule } from '../interfaces/IEngineModule';

export type NPCRole = 'worker' | 'builder' | 'merchant' | 'farmer' | 'tourist' | 'guard' | 'child' | 'animal' | 'visitor';

export interface CitizenNPC {
  id: string;
  role: NPCRole;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  scheduleState: 'home' | 'work' | 'leisure' | 'sleeping';
  currentPath: Array<{ x: number; y: number }>;
}

export class PopulationEngine implements IEngineModule {
  public name = 'PopulationEngine';
  private citizens: Map<string, CitizenNPC> = new Map();

  public async init(): Promise<void> {
    console.log('[PopulationEngine] Shared NPC framework initialized.');
  }

  public spawnCitizen(role: NPCRole, x: number, y: number): CitizenNPC {
    const npc: CitizenNPC = {
      id: `npc_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      role,
      x,
      y,
      targetX: x,
      targetY: y,
      speed: 1.5,
      scheduleState: 'work',
      currentPath: [],
    };
    this.citizens.set(npc.id, npc);
    return npc;
  }

  public update(dt: number): void {
    this.citizens.forEach((npc) => {
      // Basic movement along path
      if (npc.currentPath.length > 0) {
        const nextNode = npc.currentPath[0];
        const dx = nextNode.x - npc.x;
        const dy = nextNode.y - npc.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.1) {
          npc.x = nextNode.x;
          npc.y = nextNode.y;
          npc.currentPath.shift();
        } else {
          npc.x += (dx / dist) * npc.speed * dt;
          npc.y += (dy / dist) * npc.speed * dt;
        }
      }
    });
  }

  public getCitizens(): CitizenNPC[] {
    return Array.from(this.citizens.values());
  }
}

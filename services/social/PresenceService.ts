/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../../engine/events/EventBus';
import { networkClient } from '../../engine/network/NetworkClient';

export interface PlayerPresence {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'away';
  cursorX: number;
  cursorY: number;
  activeTool: string;
}

class PresenceService {
  private presences: Map<string, PlayerPresence> = new Map();

  constructor() {
    eventBus.on('SERVER_CMD_PRESENCE_UPDATE', (msg: any) => {
      if (msg.senderId === networkClient.getLocalClientId()) return; // Ignore self

      const p = msg.payload;
      this.presences.set(msg.senderId, {
        id: msg.senderId,
        name: p.name || msg.senderId,
        status: p.status || 'online',
        cursorX: p.cursorX || 0,
        cursorY: p.cursorY || 0,
        activeTool: p.activeTool || 'None'
      });

      // Cleanup offline
      if (p.status === 'offline') {
        this.presences.delete(msg.senderId);
      }

      eventBus.emit('PRESENCES_UPDATED', this.getAllPresences());
    });
  }

  public getAllPresences(): PlayerPresence[] {
    return Array.from(this.presences.values()).filter(p => p.status !== 'offline');
  }

  public broadcastMyPresence(name: string, x: number, y: number, tool: string) {
    networkClient.dispatchCommand('CMD_PRESENCE_UPDATE', {
      name,
      status: 'online',
      cursorX: x,
      cursorY: y,
      activeTool: tool
    });
  }
}

export const presenceService = new PresenceService();

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NetworkMessage, INetworkTransport } from './INetworkTransport';
import { BUILDINGS } from '../../constants';
import { BuildingType } from '../../types';

// A mock transport that connects to our LocalServerHost synchronously in memory
export class LocalTransport implements INetworkTransport {
  private messageCallback: ((msg: NetworkMessage) => void) | null = null;
  private connectCallback: (() => void) | null = null;
  private disconnectCallback: (() => void) | null = null;
  public clientId: string = '';

  public async connect(url?: string): Promise<void> {
    // Register with LocalServerHost (simulated)
    localServerHost.registerClient(this);
    if (this.connectCallback) this.connectCallback();
  }

  public disconnect(): void {
    localServerHost.unregisterClient(this);
    if (this.disconnectCallback) this.disconnectCallback();
  }

  public send(message: NetworkMessage): void {
    localServerHost.receiveFromClient(this, message);
  }

  public receiveFromServer(message: NetworkMessage): void {
    if (this.messageCallback) {
      this.messageCallback(message);
    }
  }

  public onMessage(callback: (msg: NetworkMessage) => void): void {
    this.messageCallback = callback;
  }

  public onConnect(callback: () => void): void {
    this.connectCallback = callback;
  }

  public onDisconnect(callback: () => void): void {
    this.disconnectCallback = callback;
  }
}

class LocalServerHost {
  private clients: Set<LocalTransport> = new Set();
  
  // Master state
  private state = {
    resources: {} as Record<string, number>,
    buildings: [] as any[],
    money: 1000,
    population: 0,
    era: 1,
    level: 1,
  };

  public registerClient(client: LocalTransport): void {
    this.clients.add(client);
    console.log('[LocalServerHost] Client connected. Total:', this.clients.size);
  }

  public unregisterClient(client: LocalTransport): void {
    this.clients.delete(client);
  }

  public receiveFromClient(sender: LocalTransport, msg: NetworkMessage): void {
    // Validation Pipeline: Auth -> Permissions -> Economy -> Resources -> Requirements
    
    // 1. Auth Validation (Mocked)
    if (!sender.clientId && msg.type !== 'CMD_PRESENCE_UPDATE') {
      this.sendError(sender, 'Unauthorized: Please log in first.');
      return;
    }

    // 2. Permissions Validation (Mocked)
    // Assume all connected players have permission for now, but this is where role checks go.
    
    let validated = false;
    let errorMessage = '';

    switch (msg.type) {
      case 'CMD_BUILD_REQUEST': {
        const payload = msg.payload;
        const bType: BuildingType = payload.buildingType;
        const config = BUILDINGS[bType];

        if (!config) {
          errorMessage = 'Invalid building type.';
          break;
        }

        // 3. Economy & Resource Validation
        if (this.state.money < config.cost) {
          errorMessage = `Insufficient funds to build ${config.name}. Required: $${config.cost}.`;
          break;
        }

        // 4. Requirements Validation
        // E.g., check level, era, existing buildings.
        if (config.workersReq && this.state.population < config.workersReq) {
           // Not strictly blocking build in some games, but good to have logic.
        }

        // Apply changes to master state
        this.state.money -= config.cost;
        validated = true;
        break;
      }
      
      case 'CMD_PRESENCE_UPDATE':
        if (msg.payload.clientId) {
          sender.clientId = msg.payload.clientId;
        }
        validated = true;
        break;
        
      default:
        // By default, allow unknown commands for now, or log them
        validated = true;
        break;
    }

    if (validated) {
      // Broadcast valid state mutations to everyone
      this.broadcast(msg, sender);
    } else {
      // Return descriptive validation error to the client
      this.sendError(sender, errorMessage || 'Action rejected by server validation.');
    }
  }

  private sendError(client: LocalTransport, message: string): void {
    console.warn(`[LocalServerHost] Validation failed: ${message}`);
    client.receiveFromServer({
      type: 'SERVER_ERROR',
      payload: { message },
      timestamp: Date.now()
    });
  }

  public broadcast(msg: NetworkMessage, exclude?: LocalTransport): void {
    for (const client of this.clients) {
      if (client !== exclude) {
        setTimeout(() => {
          client.receiveFromServer(msg);
        }, 10);
      }
    }
  }
}

export const localServerHost = new LocalServerHost();

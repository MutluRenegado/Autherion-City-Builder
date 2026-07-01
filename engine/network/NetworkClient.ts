/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INetworkTransport, NetworkMessage } from './INetworkTransport';
import { eventBus } from '../events/EventBus';

class NetworkClient {
  private transport: INetworkTransport | null = null;
  private myId: string = `Dev_${Math.floor(Math.random() * 1000)}`;

  public getLocalClientId() {
    return this.myId;
  }

  public setLocalClientId(id: string) {
    this.myId = id;
  }

  public connect(transport: INetworkTransport) {
    this.transport = transport;

    this.transport.onConnect(() => {
      console.log('[NetworkClient] Connected to server.');
      eventBus.emit('NET_CONNECTED');
    });

    this.transport.onDisconnect(() => {
      console.log('[NetworkClient] Disconnected from server.');
      eventBus.emit('NET_DISCONNECTED');
    });

    this.transport.onMessage((msg) => {
      this.handleServerMessage(msg);
    });

    this.transport.connect();
  }

  public disconnect() {
    if (this.transport) {
      this.transport.disconnect();
    }
  }

  public dispatchCommand(type: string, payload: any) {
    if (!this.transport) return;
    
    const msg: NetworkMessage = {
      type,
      payload,
      senderId: this.myId,
      timestamp: Date.now()
    };
    
    this.transport.send(msg);
  }

  private handleServerMessage(msg: NetworkMessage) {
    // When the server echoes back or sends a new event, we emit it to the local engine
    // The prefix 'SERVER_' indicates it has been validated and committed by the server.
    eventBus.emit(`SERVER_${msg.type}`, msg);
  }
}

export const networkClient = new NetworkClient();

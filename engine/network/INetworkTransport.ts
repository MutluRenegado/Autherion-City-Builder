/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NetworkMessage {
  type: string;
  payload: any;
  senderId?: string;
  timestamp: number;
}

export interface INetworkTransport {
  connect(url?: string): Promise<void>;
  disconnect(): void;
  send(message: NetworkMessage): void;
  onMessage(callback: (msg: NetworkMessage) => void): void;
  onConnect(callback: () => void): void;
  onDisconnect(callback: () => void): void;
}

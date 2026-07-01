/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  channel: 'global' | 'team';
  timestamp: number;
  isPinned?: boolean;
}

class ChatService {
  private messages: ChatMessage[] = [];
  private listeners: ((msgs: ChatMessage[]) => void)[] = [];

  public sendMessage(channel: 'global' | 'team', text: string) {
    const msg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'local_player',
      senderName: 'Mayor',
      text,
      channel,
      timestamp: Date.now()
    };
    this.messages.push(msg);
    this.notify();
  }

  public onMessagesUpdated(callback: (msgs: ChatMessage[]) => void) {
    this.listeners.push(callback);
    callback([...this.messages]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    this.listeners.forEach(l => l([...this.messages]));
  }
}

export const chatService = new ChatService();

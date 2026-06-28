/**
 * SkyMetropolis V1 — Live City Chat & Social Messaging Service
 */

import { doc, setDoc, collection, onSnapshot, query, where, orderBy, limit, addDoc } from 'firebase/firestore';
import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';
import { ChatMessageDoc } from '../firebase/schema';

export interface ChatMessage {
  id: string;
  senderUid: string;
  senderName: string;
  channel: 'team' | 'announcements' | 'private';
  text: string;
  timestamp: number;
  isPinned?: boolean;
  reactions?: Record<string, string[]>;
}

type ChatCallback = (messages: ChatMessage[]) => void;

export class CityChatService {
  private static instance: CityChatService;
  private localMessages: ChatMessage[] = [];
  private listeners: ChatCallback[] = [];

  private constructor() {
    this.initMockMessages();
  }

  public static getInstance(): CityChatService {
    if (!CityChatService.instance) {
      CityChatService.instance = new CityChatService();
    }
    return CityChatService.instance;
  }

  private initMockMessages() {
    this.localMessages = [
      {
        id: 'msg-1',
        senderUid: 'sys',
        senderName: 'City Council',
        channel: 'announcements',
        text: '📢 Welcome to AtherionHQ: City Builder Multiplayer! Cooperate to build a thriving metropolis.',
        timestamp: Date.now() - 3600000,
        isPinned: true
      },
      {
        id: 'msg-2',
        senderUid: 'mayor-1',
        senderName: 'Mayor John',
        channel: 'team',
        text: 'Hey team, I expanded the main highway near the commercial district!',
        timestamp: Date.now() - 1800000
      }
    ];
  }

  public onMessagesUpdated(cb: ChatCallback): () => void {
    this.listeners.push(cb);
    cb(this.localMessages);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  public async sendMessage(channel: 'team' | 'announcements' | 'private', text: string): Promise<boolean> {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || 'Mayor') : 'Mayor (You)';

    const newMsg: ChatMessage = {
      id: 'msg-' + Math.random().toString(36).substring(2, 11),
      senderUid: uid,
      senderName: displayName,
      channel,
      text,
      timestamp: Date.now()
    };

    this.localMessages.push(newMsg);
    this.listeners.forEach(cb => cb(this.localMessages));
    analyticsService.trackEvent('chat_message_sent', { channel });

    if (!firebaseService.getFirebaseEnabled() || !user) return true;

    try {
      const db = firebaseService.getFirestore();
      await addDoc(collection(db, 'chat'), {
        workspaceId: 'default-workspace-1',
        ...newMsg
      });
      return true;
    } catch (e: any) {
      console.error("[CityChatService] Firestore send message error:", e);
      return true;
    }
  }
}

export const cityChatService = CityChatService.getInstance();

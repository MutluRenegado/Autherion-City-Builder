/**
 * SkyMetropolis V1 — Activity Log & Audit Trail Service
 */

import { addDoc, collection } from 'firebase/firestore';
import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';

export interface ActivityEvent {
  id: string;
  actorUid: string;
  actorName: string;
  action: string;
  details: string;
  timestamp: number;
}

type ActivityCallback = (events: ActivityEvent[]) => void;

export class ActivityLogService {
  private static instance: ActivityLogService;
  private logs: ActivityEvent[] = [];
  private listeners: ActivityCallback[] = [];

  private constructor() {
    this.logEvent('System Initialized', 'AtherionHQ Engine loaded');
  }

  public static getInstance(): ActivityLogService {
    if (!ActivityLogService.instance) {
      ActivityLogService.instance = new ActivityLogService();
    }
    return ActivityLogService.instance;
  }

  public onLogsUpdated(cb: ActivityCallback): () => void {
    this.listeners.push(cb);
    cb(this.logs);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  public async logEvent(action: string, details: string): Promise<ActivityEvent> {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || 'Mayor') : 'Mayor (You)';

    const event: ActivityEvent = {
      id: 'act-' + Math.random().toString(36).substring(2, 11),
      actorUid: uid,
      actorName: displayName,
      action,
      details,
      timestamp: Date.now()
    };

    this.logs.unshift(event);
    if (this.logs.length > 100) this.logs.pop(); // keep last 100

    this.listeners.forEach(cb => cb(this.logs));
    analyticsService.trackEvent('activity_logged', { action });

    if (!firebaseService.getFirebaseEnabled() || !user) return event;

    try {
      const db = firebaseService.getFirestore();
      await addDoc(collection(db, 'activity_logs'), {
        workspaceId: 'default-workspace-1',
        ...event
      });
    } catch (e: any) {
      console.error("[ActivityLogService] Firestore log error:", e);
    }

    return event;
  }

  public getLogs(): ActivityEvent[] {
    return this.logs;
  }
}

export const activityLogService = ActivityLogService.getInstance();

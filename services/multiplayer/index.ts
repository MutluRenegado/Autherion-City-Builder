/**
 * SkyMetropolis V1 — Real-Time Multiplayer Collaboration Engine
 */

import { doc, setDoc, onSnapshot, updateDoc, deleteDoc } from 'firebase/firestore';
import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';
import { workspaceService } from '../workspace';
import { Grid, TileData } from '../../types';
import { PresenceDoc, TileLockDoc } from '../firebase/schema';

export interface RemoteUserPresence {
  uid: string;
  displayName: string;
  status: 'online' | 'idle' | 'offline';
  lastSeen: number;
  currentTool?: string;
  cursorTile?: { x: number; y: number };
}

export interface TileLockInfo {
  tileKey: string; // "x_y"
  lockedBy: string; // uid
  userDisplayName: string;
  lockedAt: number;
}

type GridSyncCallback = (grid: Grid) => void;
type PresenceSyncCallback = (presences: RemoteUserPresence[]) => void;
type LockSyncCallback = (locks: Record<string, TileLockInfo>) => void;

export class RealtimeMultiplayerEngine {
  private static instance: RealtimeMultiplayerEngine;
  private activeLocks: Record<string, TileLockInfo> = {};
  private remotePresences: Map<string, RemoteUserPresence> = new Map();
  private gridSyncListeners: GridSyncCallback[] = [];
  private presenceSyncListeners: PresenceSyncCallback[] = [];
  private lockSyncListeners: LockSyncCallback[] = [];

  private presenceHeartbeatTimer: any = null;
  private unsubscribeGrid: (() => void) | null = null;
  private unsubscribeLocks: (() => void) | null = null;
  private unsubscribePresence: (() => void) | null = null;

  private constructor() {
    this.startPresenceHeartbeat();
  }

  public static getInstance(): RealtimeMultiplayerEngine {
    if (!RealtimeMultiplayerEngine.instance) {
      RealtimeMultiplayerEngine.instance = new RealtimeMultiplayerEngine();
    }
    return RealtimeMultiplayerEngine.instance;
  }

  /**
   * Start listeners for active workspace city
   */
  public initWorkspaceSession(cityId: string, onGridUpdate: GridSyncCallback) {
    this.gridSyncListeners.push(onGridUpdate);

    if (!firebaseService.getFirebaseEnabled()) {
      console.log("[MultiplayerEngine] Operating in offline/local simulation mode.");
      return;
    }

    try {
      const db = firebaseService.getFirestore();
      const cityRef = doc(db, 'cities', cityId);

      // Listen to live city grid state changes
      this.unsubscribeGrid = onSnapshot(cityRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data && data.grid) {
            console.log("[MultiplayerEngine] Received live real-time grid delta update from Firestore!");
            this.gridSyncListeners.forEach(cb => cb(data.grid));
          }
        }
      }, (err) => {
        analyticsService.logCrash('network', `Firestore grid snapshot error: ${err.message}`);
      });
    } catch (e: any) {
      analyticsService.logCrash('network', `Init multiplayer session failed: ${e.message}`);
    }
  }

  public onPresenceUpdated(cb: PresenceSyncCallback): () => void {
    this.presenceSyncListeners.push(cb);
    cb(Array.from(this.remotePresences.values()));
    return () => {
      this.presenceSyncListeners = this.presenceSyncListeners.filter(listener => listener !== cb);
    };
  }

  public onLocksUpdated(cb: LockSyncCallback): () => void {
    this.lockSyncListeners.push(cb);
    cb(this.activeLocks);
    return () => {
      this.lockSyncListeners = this.lockSyncListeners.filter(listener => listener !== cb);
    };
  }

  /**
   * Broadcast local player cursor tile and tool
   */
  public updateLocalCursor(x: number, y: number, tool: string) {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || 'Mayor') : 'Mayor (You)';

    const presence: RemoteUserPresence = {
      uid,
      displayName,
      status: 'online',
      lastSeen: Date.now(),
      currentTool: tool,
      cursorTile: { x, y }
    };

    this.remotePresences.set(uid, presence);
    this.presenceSyncListeners.forEach(cb => cb(Array.from(this.remotePresences.values())));
  }

  /**
   * Attempt to lock a specific tile prior to editing/building
   */
  public async lockTile(x: number, y: number): Promise<boolean> {
    const tileKey = `${x}_${y}`;
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || 'Mayor') : 'Mayor (You)';

    const existingLock = this.activeLocks[tileKey];
    if (existingLock && existingLock.lockedBy !== uid) {
      console.warn(`[MultiplayerEngine] Conflict: Tile (${x}, ${y}) is locked by ${existingLock.userDisplayName}.`);
      return false; // Lock acquisition rejected!
    }

    const lockInfo: TileLockInfo = {
      tileKey,
      lockedBy: uid,
      userDisplayName: displayName,
      lockedAt: Date.now()
    };

    this.activeLocks[tileKey] = lockInfo;
    this.lockSyncListeners.forEach(cb => cb(this.activeLocks));

    if (!firebaseService.getFirebaseEnabled() || !user) return true;

    try {
      const db = firebaseService.getFirestore();
      await setDoc(doc(db, 'tile_locks', tileKey), lockInfo);
      return true;
    } catch (e: any) {
      console.error("[MultiplayerEngine] Firestore tile lock error:", e);
      return true;
    }
  }

  /**
   * Release lock after placement
   */
  public async unlockTile(x: number, y: number) {
    const tileKey = `${x}_${y}`;
    delete this.activeLocks[tileKey];
    this.lockSyncListeners.forEach(cb => cb(this.activeLocks));

    const user = firebaseService.getCurrentUser();
    if (!firebaseService.getFirebaseEnabled() || !user) return;

    try {
      const db = firebaseService.getFirestore();
      await deleteDoc(doc(db, 'tile_locks', tileKey));
    } catch (e: any) {
      console.error("[MultiplayerEngine] Unlock tile firestore error:", e);
    }
  }

  /**
   * Sync tile construction edit to all remote participants
   */
  public async syncTilePlacement(cityId: string, updatedGrid: Grid) {
    if (!firebaseService.getFirebaseEnabled()) return;
    const user = firebaseService.getCurrentUser();
    if (!user) return;

    try {
      const db = firebaseService.getFirestore();
      const cityRef = doc(db, 'cities', cityId);
      await updateDoc(cityRef, {
        grid: updatedGrid,
        updatedAt: Date.now(),
        lastSavedBy: user.uid
      });
    } catch (e: any) {
      analyticsService.logCrash('network', `Sync tile placement failed: ${e.message}`);
    }
  }

  private startPresenceHeartbeat() {
    this.presenceHeartbeatTimer = setInterval(() => {
      // Refresh current player heartbeat
      const user = firebaseService.getCurrentUser();
      if (user) {
        this.updateLocalCursor(0, 0, 'none');
      }
    }, 10000);
  }

  public cleanup() {
    if (this.presenceHeartbeatTimer) clearInterval(this.presenceHeartbeatTimer);
    if (this.unsubscribeGrid) this.unsubscribeGrid();
    if (this.unsubscribeLocks) this.unsubscribeLocks();
    if (this.unsubscribePresence) this.unsubscribePresence();
  }
}

export const realtimeMultiplayerEngine = RealtimeMultiplayerEngine.getInstance();

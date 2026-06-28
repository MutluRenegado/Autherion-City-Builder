/**
 * SkyMetropolis V1 — Workspace & Team Management Service
 */

import { doc, setDoc, getDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';
import { Workspace, WorkspaceRole, WorkspacePermission, ROLE_PERMISSIONS, WorkspaceMemberInfo } from '../../types/workspace';

export class WorkspaceService {
  private static instance: WorkspaceService;
  private currentWorkspace: Workspace | null = null;
  private localWorkspaces: Map<string, Workspace> = new Map();

  private constructor() {
    this.initMockDefaultWorkspace();
  }

  public static getInstance(): WorkspaceService {
    if (!WorkspaceService.instance) {
      WorkspaceService.instance = new WorkspaceService();
    }
    return WorkspaceService.instance;
  }

  private initMockDefaultWorkspace() {
    const defaultWs: Workspace = {
      id: 'default-workspace-1',
      name: 'AtherionHQ Capital Region',
      ownerId: 'local-player-uid',
      inviteCode: 'ATH-7777',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      activeCityId: 'city-1',
      members: {
        'local-player-uid': {
          uid: 'local-player-uid',
          displayName: 'Mayor (You)',
          role: 'Owner',
          joinedAt: Date.now()
        }
      }
    };
    this.localWorkspaces.set(defaultWs.id, defaultWs);
    this.currentWorkspace = defaultWs;
  }

  public getCurrentWorkspace(): Workspace | null {
    return this.currentWorkspace;
  }

  public setCurrentWorkspace(ws: Workspace) {
    this.currentWorkspace = ws;
  }

  /**
   * Check if a specific user (or currently logged in user) has a permission
   */
  public hasPermission(permission: WorkspacePermission, uid?: string): boolean {
    const user = uid ? { uid } : firebaseService.getCurrentUser();
    const userUid = user ? user.uid : 'local-player-uid';

    if (!this.currentWorkspace) return true; // fallback grant if uninitialized

    const member = this.currentWorkspace.members[userUid];
    if (!member) return false;

    const allowedPermissions = ROLE_PERMISSIONS[member.role] || [];
    return allowedPermissions.includes(permission);
  }

  /**
   * Create a new workspace
   */
  public async createWorkspace(name: string): Promise<Workspace> {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || user.email || 'Mayor') : 'Mayor (You)';

    const newWs: Workspace = {
      id: 'ws-' + Math.random().toString(36).substring(2, 11),
      name,
      ownerId: uid,
      inviteCode: 'ATH-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      activeCityId: 'city-' + Date.now(),
      members: {
        [uid]: {
          uid,
          displayName,
          email: user?.email || undefined,
          role: 'Owner',
          joinedAt: Date.now()
        }
      }
    };

    if (!firebaseService.getFirebaseEnabled() || !user) {
      this.localWorkspaces.set(newWs.id, newWs);
      this.currentWorkspace = newWs;
      analyticsService.trackEvent('workspace_created', { name, mode: 'mock' });
      return newWs;
    }

    try {
      const db = firebaseService.getFirestore();
      await setDoc(doc(db, 'workspaces', newWs.id), newWs);
      this.currentWorkspace = newWs;
      analyticsService.trackEvent('workspace_created', { name, mode: 'real' });
      return newWs;
    } catch (e: any) {
      analyticsService.logCrash('network', `Failed to create workspace in Firestore: ${e.message}`);
      this.localWorkspaces.set(newWs.id, newWs);
      this.currentWorkspace = newWs;
      return newWs;
    }
  }

  /**
   * Join workspace by invite code
   */
  public async joinWorkspaceByCode(inviteCode: string): Promise<Workspace | null> {
    const user = firebaseService.getCurrentUser();
    const uid = user ? user.uid : 'local-player-uid';
    const displayName = user ? (user.displayName || user.email || 'Deputy Mayor') : 'Deputy Mayor (Guest)';

    if (!firebaseService.getFirebaseEnabled() || !user) {
      for (const ws of this.localWorkspaces.values()) {
        if (ws.inviteCode.toUpperCase() === inviteCode.toUpperCase()) {
          ws.members[uid] = {
            uid,
            displayName,
            role: 'Deputy Mayor',
            joinedAt: Date.now()
          };
          this.currentWorkspace = ws;
          analyticsService.trackEvent('workspace_joined', { inviteCode, mode: 'mock' });
          return ws;
        }
      }
      return null;
    }

    try {
      const db = firebaseService.getFirestore();
      const q = query(collection(db, 'workspaces'), where('inviteCode', '==', inviteCode.toUpperCase()));
      const snap = await getDocs(q);

      if (snap.empty) return null;

      const wsDoc = snap.docs[0];
      const wsData = wsDoc.data() as Workspace;

      wsData.members[uid] = {
        uid,
        displayName,
        email: user.email || undefined,
        role: 'Deputy Mayor',
        joinedAt: Date.now()
      };
      wsData.updatedAt = Date.now();

      await updateDoc(doc(db, 'workspaces', wsData.id), {
        members: wsData.members,
        updatedAt: wsData.updatedAt
      });

      this.currentWorkspace = wsData;
      analyticsService.trackEvent('workspace_joined', { inviteCode, mode: 'real' });
      return wsData;
    } catch (e: any) {
      analyticsService.logCrash('network', `Join workspace failed: ${e.message}`);
      return null;
    }
  }

  /**
   * Change member role
   */
  public async updateMemberRole(targetUid: string, newRole: WorkspaceRole): Promise<boolean> {
    if (!this.hasPermission('MANAGE_ROLES')) {
      console.warn("[WorkspaceService] Permission denied: MANAGE_ROLES required.");
      return false;
    }

    if (!this.currentWorkspace) return false;

    const member = this.currentWorkspace.members[targetUid];
    if (!member) return false;

    // Protection: cannot demote owner directly through role change
    if (member.role === 'Owner' && newRole !== 'Owner') {
      console.warn("[WorkspaceService] Cannot demote Owner directly. Use transferOwnership instead.");
      return false;
    }

    member.role = newRole;
    this.currentWorkspace.updatedAt = Date.now();

    return this.persistCurrentWorkspace();
  }

  /**
   * Transfer workspace ownership
   */
  public async transferOwnership(newOwnerUid: string): Promise<boolean> {
    if (!this.hasPermission('TRANSFER_OWNERSHIP')) {
      console.warn("[WorkspaceService] Permission denied: TRANSFER_OWNERSHIP required.");
      return false;
    }

    if (!this.currentWorkspace) return false;
    const previousOwnerUid = this.currentWorkspace.ownerId;
    const targetMember = this.currentWorkspace.members[newOwnerUid];

    if (!targetMember) return false;

    // Swap roles
    this.currentWorkspace.ownerId = newOwnerUid;
    targetMember.role = 'Owner';
    if (this.currentWorkspace.members[previousOwnerUid]) {
      this.currentWorkspace.members[previousOwnerUid].role = 'Administrator';
    }

    this.currentWorkspace.updatedAt = Date.now();
    analyticsService.trackEvent('workspace_ownership_transferred', { previousOwnerUid, newOwnerUid });

    return this.persistCurrentWorkspace();
  }

  /**
   * Remove member from workspace
   */
  public async removeMember(targetUid: string): Promise<boolean> {
    if (!this.hasPermission('REMOVE_MEMBERS')) return false;
    if (!this.currentWorkspace) return false;

    if (this.currentWorkspace.ownerId === targetUid) {
      console.warn("[WorkspaceService] Cannot remove workspace Owner.");
      return false;
    }

    delete this.currentWorkspace.members[targetUid];
    this.currentWorkspace.updatedAt = Date.now();

    return this.persistCurrentWorkspace();
  }

  private async persistCurrentWorkspace(): Promise<boolean> {
    if (!this.currentWorkspace) return false;

    const user = firebaseService.getCurrentUser();
    if (!firebaseService.getFirebaseEnabled() || !user) {
      this.localWorkspaces.set(this.currentWorkspace.id, this.currentWorkspace);
      return true;
    }

    try {
      const db = firebaseService.getFirestore();
      await updateDoc(doc(db, 'workspaces', this.currentWorkspace.id), {
        members: this.currentWorkspace.members,
        ownerId: this.currentWorkspace.ownerId,
        updatedAt: this.currentWorkspace.updatedAt
      });
      return true;
    } catch (e: any) {
      analyticsService.logCrash('network', `Failed to persist workspace updates: ${e.message}`);
      return false;
    }
  }
}

export const workspaceService = WorkspaceService.getInstance();

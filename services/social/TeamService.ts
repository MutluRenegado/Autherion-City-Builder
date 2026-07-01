/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { authService } from './AuthService';
import { eventBus } from '../../engine/events/EventBus';

export type TeamRole = 'Founder' | 'Leader' | 'Co-Leader' | 'Officer' | 'Architect' | 'Economy Manager' | 'Research Manager' | 'Member' | 'Guest';

export interface TeamPermissions {
  canBuild: boolean;
  canDemolish: boolean;
  canManageTaxes: boolean;
  canManageBudget: boolean;
  canManageResearch: boolean;
  canInvite: boolean;
  canKick: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  joinedAt: number;
}

export interface Team {
  id: string;
  name: string;
  members: Record<string, TeamMember>;
  inviteCode: string;
}

const ROLE_PERMISSIONS: Record<TeamRole, TeamPermissions> = {
  'Founder': { canBuild: true, canDemolish: true, canManageTaxes: true, canManageBudget: true, canManageResearch: true, canInvite: true, canKick: true },
  'Leader': { canBuild: true, canDemolish: true, canManageTaxes: true, canManageBudget: true, canManageResearch: true, canInvite: true, canKick: true },
  'Co-Leader': { canBuild: true, canDemolish: true, canManageTaxes: true, canManageBudget: true, canManageResearch: true, canInvite: true, canKick: false },
  'Officer': { canBuild: true, canDemolish: true, canManageTaxes: false, canManageBudget: false, canManageResearch: true, canInvite: true, canKick: false },
  'Architect': { canBuild: true, canDemolish: true, canManageTaxes: false, canManageBudget: false, canManageResearch: false, canInvite: false, canKick: false },
  'Economy Manager': { canBuild: false, canDemolish: false, canManageTaxes: true, canManageBudget: true, canManageResearch: false, canInvite: false, canKick: false },
  'Research Manager': { canBuild: false, canDemolish: false, canManageTaxes: false, canManageBudget: false, canManageResearch: true, canInvite: false, canKick: false },
  'Member': { canBuild: true, canDemolish: false, canManageTaxes: false, canManageBudget: false, canManageResearch: false, canInvite: false, canKick: false },
  'Guest': { canBuild: false, canDemolish: false, canManageTaxes: false, canManageBudget: false, canManageResearch: false, canInvite: false, canKick: false },
};

class TeamService {
  private currentTeam: Team | null = null;

  constructor() {
    // Listen to Auth to auto-create a personal team if logging in
    eventBus.on('AUTH_STATE_CHANGED', (profile: any) => {
      if (profile && !this.currentTeam) {
        this.createTeam(`${profile.name}'s City`);
      }
    });
  }

  public getCurrentTeam(): Team | null {
    return this.currentTeam;
  }

  public getMyPermissions(): TeamPermissions | null {
    const profile = authService.getCurrentProfile();
    if (!profile || !this.currentTeam) return null;
    
    const member = this.currentTeam.members[profile.id];
    if (!member) return null;

    return ROLE_PERMISSIONS[member.role];
  }

  public createTeam(name: string): void {
    const profile = authService.getCurrentProfile();
    if (!profile) return;

    this.currentTeam = {
      id: `team_${Math.floor(Math.random() * 10000)}`,
      name,
      inviteCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
      members: {
        [profile.id]: {
          id: profile.id,
          name: profile.name,
          role: 'Founder',
          joinedAt: Date.now()
        }
      }
    };
    eventBus.emit('TEAM_STATE_CHANGED', this.currentTeam);
  }

  public updateRole(memberId: string, role: TeamRole): void {
    const myPerms = this.getMyPermissions();
    if (myPerms && myPerms.canKick && this.currentTeam && this.currentTeam.members[memberId]) {
      this.currentTeam.members[memberId].role = role;
      eventBus.emit('TEAM_STATE_CHANGED', this.currentTeam);
    }
  }
}

export const teamService = new TeamService();

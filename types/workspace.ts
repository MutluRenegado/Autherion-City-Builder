/**
 * SkyMetropolis V1 — Workspace & RBAC Permission Types
 */

export type WorkspaceRole =
  | 'Owner'
  | 'Administrator'
  | 'Mayor'
  | 'Deputy Mayor'
  | 'City Planner'
  | 'Transport Manager'
  | 'Utility Manager'
  | 'Economy Manager'
  | 'Environment Manager'
  | 'Emergency Manager'
  | 'Analyst'
  | 'Viewer';

export type WorkspacePermission =
  | 'MANAGE_WORKSPACE'     // Rename, settings, delete workspace
  | 'MANAGE_ROLES'         // Promote/demote members
  | 'INVITE_MEMBERS'       // Send/generate invite codes
  | 'REMOVE_MEMBERS'       // Kick members
  | 'TRANSFER_OWNERSHIP'   // Hand over ownership
  | 'BUILD_ROADS'          // Construct roads & transport
  | 'BUILD_ZONES'          // Residential, commercial, industrial zoning
  | 'BUILD_UTILITIES'      // Power plants, water towers, waste treatment
  | 'BUILD_CIVIC'          // Parks, schools, hospitals, emergency buildings
  | 'ADJUST_TAXES'         // Fiscal management, tax rates
  | 'MANAGE_TRADE'         // Import/export resource contracts
  | 'INITIATE_VOTE'        // Start major infrastructure proposal votes
  | 'CAST_VOTE'            // Vote on proposals
  | 'VIEW_ANALYTICS'       // Access city analytics & financial reports
  | 'SEND_CHAT_MESSAGE';   // Participate in team chat

export const ROLE_PERMISSIONS: Record<WorkspaceRole, WorkspacePermission[]> = {
  Owner: [
    'MANAGE_WORKSPACE', 'MANAGE_ROLES', 'INVITE_MEMBERS', 'REMOVE_MEMBERS', 'TRANSFER_OWNERSHIP',
    'BUILD_ROADS', 'BUILD_ZONES', 'BUILD_UTILITIES', 'BUILD_CIVIC',
    'ADJUST_TAXES', 'MANAGE_TRADE', 'INITIATE_VOTE', 'CAST_VOTE',
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  Administrator: [
    'MANAGE_WORKSPACE', 'MANAGE_ROLES', 'INVITE_MEMBERS', 'REMOVE_MEMBERS',
    'BUILD_ROADS', 'BUILD_ZONES', 'BUILD_UTILITIES', 'BUILD_CIVIC',
    'ADJUST_TAXES', 'MANAGE_TRADE', 'INITIATE_VOTE', 'CAST_VOTE',
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  Mayor: [
    'INVITE_MEMBERS', 'BUILD_ROADS', 'BUILD_ZONES', 'BUILD_UTILITIES', 'BUILD_CIVIC',
    'ADJUST_TAXES', 'MANAGE_TRADE', 'INITIATE_VOTE', 'CAST_VOTE',
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Deputy Mayor': [
    'BUILD_ROADS', 'BUILD_ZONES', 'BUILD_UTILITIES', 'BUILD_CIVIC',
    'ADJUST_TAXES', 'MANAGE_TRADE', 'INITIATE_VOTE', 'CAST_VOTE',
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'City Planner': [
    'BUILD_ROADS', 'BUILD_ZONES', 'BUILD_CIVIC', 'CAST_VOTE',
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Transport Manager': [
    'BUILD_ROADS', 'CAST_VOTE', 'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Utility Manager': [
    'BUILD_UTILITIES', 'CAST_VOTE', 'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Economy Manager': [
    'ADJUST_TAXES', 'MANAGE_TRADE', 'CAST_VOTE', 'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Environment Manager': [
    'BUILD_CIVIC', 'CAST_VOTE', 'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  'Emergency Manager': [
    'BUILD_CIVIC', 'CAST_VOTE', 'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE'
  ],
  Analyst: [
    'VIEW_ANALYTICS', 'SEND_CHAT_MESSAGE', 'CAST_VOTE'
  ],
  Viewer: [
    'VIEW_ANALYTICS'
  ]
};

export interface WorkspaceMemberInfo {
  uid: string;
  displayName: string;
  email?: string;
  role: WorkspaceRole;
  joinedAt: number;
}

export interface Workspace {
  id: string;
  name: string;
  ownerId: string;
  inviteCode: string;
  createdAt: number;
  updatedAt: number;
  members: Record<string, WorkspaceMemberInfo>;
  activeCityId: string;
}

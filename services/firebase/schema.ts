/**
 * Firestore Database Schema Definitions for SkyMetropolis V1
 */

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email?: string;
  photoURL?: string;
  createdAt: number;
  lastActiveAt: number;
  workspaces: string[]; // List of workspace IDs user belongs to
}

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

export interface WorkspaceMember {
  uid: string;
  displayName: string;
  email?: string;
  role: WorkspaceRole;
  joinedAt: number;
}

export interface WorkspaceDoc {
  id: string;
  name: string;
  ownerId: string;
  createdAt: number;
  updatedAt: number;
  members: Record<string, WorkspaceMember>; // key is uid
  activeCityId: string;
  settings: {
    publicInviteEnabled: boolean;
    defaultRole: WorkspaceRole;
    votingThreshold: number; // percentage, e.g. 50, 66
  };
}

export interface CityDataDoc {
  id: string;
  workspaceId: string;
  cityName: string;
  createdAt: number;
  updatedAt: number;
  lastSavedBy: string; // uid
  stats: {
    money: number;
    population: number;
    day: number;
    weather: string;
    happiness: number;
    greenScore: number;
    trafficEfficiency: number;
  };
  grid: Array<Array<{
    x: number;
    y: number;
    buildingType: string;
    variant?: number;
    level?: number;
  }>>;
  history: Array<{
    day: number;
    money: number;
    population: number;
  }>;
}

export interface TileLockDoc {
  tileKey: string; // "x_y"
  lockedBy: string; // uid
  userDisplayName: string;
  lockedAt: number;
  expiresAt: number;
}

export interface PresenceDoc {
  uid: string;
  displayName: string;
  status: 'online' | 'idle' | 'offline';
  lastSeen: number;
  currentTool?: string;
  cursorTile?: { x: number; y: number };
}

export interface ChatMessageDoc {
  id: string;
  workspaceId: string;
  senderUid: string;
  senderName: string;
  channel: 'team' | 'announcements' | 'private';
  recipientUid?: string;
  text: string;
  timestamp: number;
  isPinned?: boolean;
  reactions?: Record<string, string[]>; // emoji -> array of uids
}

export interface ActivityLogDoc {
  id: string;
  workspaceId: string;
  actorUid: string;
  actorName: string;
  action: string; // e.g. "built_airport", "increased_tax"
  details: string;
  timestamp: number;
}

export interface ProposalDoc {
  id: string;
  workspaceId: string;
  proposerUid: string;
  proposerName: string;
  title: string;
  description: string;
  category: 'infrastructure' | 'policy' | 'budget' | 'expansion';
  targetAction: string;
  createdAt: number;
  expiresAt: number;
  status: 'active' | 'passed' | 'rejected' | 'expired';
  votes: Record<string, 'yes' | 'no'>; // uid -> vote
  threshold: number;
}

export interface TradeOfferDoc {
  id: string;
  sellerCityId: string;
  sellerCityName: string;
  resourceType: 'electricity' | 'water' | 'materials' | 'tech';
  amount: number;
  pricePerUnit: number;
  createdAt: number;
  status: 'open' | 'completed' | 'cancelled';
}

/**
 * SkyMetropolis V1 — Governance & Democratic Voting Service
 */

import { activityLogService } from '../activity';
import { analyticsService } from '../analytics';

export interface GovernanceProposal {
  id: string;
  title: string;
  description: string;
  category: 'infrastructure' | 'policy' | 'budget' | 'expansion';
  proposerName: string;
  createdAt: number;
  expiresAt: number;
  votesYes: number;
  votesNo: number;
  votedUsers: Record<string, 'yes' | 'no'>;
  status: 'active' | 'passed' | 'rejected';
  threshold: number; // percentage required e.g. 50
}

type VotingCallback = (proposals: GovernanceProposal[]) => void;

export class GovernanceVotingService {
  private static instance: GovernanceVotingService;
  private proposals: GovernanceProposal[] = [];
  private listeners: VotingCallback[] = [];

  private constructor() {
    this.initDefaultProposals();
  }

  public static getInstance(): GovernanceVotingService {
    if (!GovernanceVotingService.instance) {
      GovernanceVotingService.instance = new GovernanceVotingService();
    }
    return GovernanceVotingService.instance;
  }

  private initDefaultProposals() {
    this.proposals = [
      {
        id: 'prop-1',
        title: 'Construct International Airport Hub',
        description: 'Approve $50,000 regional budget allocation for international transport connection.',
        category: 'infrastructure',
        proposerName: 'Mayor John',
        createdAt: Date.now() - 3600000,
        expiresAt: Date.now() + 86400000,
        votesYes: 2,
        votesNo: 0,
        votedUsers: { 'mayor-1': 'yes', 'mayor-2': 'yes' },
        status: 'active',
        threshold: 50
      }
    ];
  }

  public onProposalsUpdated(cb: VotingCallback): () => void {
    this.listeners.push(cb);
    cb(this.proposals);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  public async createProposal(title: string, description: string, category: GovernanceProposal['category']): Promise<GovernanceProposal> {
    const newProp: GovernanceProposal = {
      id: 'prop-' + Math.random().toString(36).substring(2, 11),
      title,
      description,
      category,
      proposerName: 'Mayor (You)',
      createdAt: Date.now(),
      expiresAt: Date.now() + 86400000, // 24 hours
      votesYes: 1,
      votesNo: 0,
      votedUsers: { 'local-player-uid': 'yes' },
      status: 'active',
      threshold: 50
    };

    this.proposals.unshift(newProp);
    this.listeners.forEach(cb => cb(this.proposals));

    await activityLogService.logEvent('Initiated Voting Proposal', `Proposed "${title}" (${category}).`);
    analyticsService.trackEvent('proposal_created', { title, category });

    return newProp;
  }

  public async castVote(proposalId: string, vote: 'yes' | 'no', uid: string = 'local-player-uid'): Promise<boolean> {
    const prop = this.proposals.find(p => p.id === proposalId);
    if (!prop || prop.status !== 'active') return false;

    if (prop.votedUsers[uid]) {
      console.warn("[GovernanceVotingService] User has already voted on this proposal.");
      return false;
    }

    prop.votedUsers[uid] = vote;
    if (vote === 'yes') prop.votesYes++;
    else prop.votesNo++;

    // Evaluate approval threshold
    const totalVotes = prop.votesYes + prop.votesNo;
    const approvalPercentage = (prop.votesYes / totalVotes) * 100;

    if (approvalPercentage >= prop.threshold) {
      prop.status = 'passed';
      await activityLogService.logEvent('Proposal PASSED', `Governance proposal "${prop.title}" passed with ${approvalPercentage.toFixed(0)}% approval!`);
    }

    this.listeners.forEach(cb => cb(this.proposals));
    analyticsService.trackEvent('vote_cast', { proposalId, vote });
    return true;
  }
}

export const governanceVotingService = GovernanceVotingService.getInstance();

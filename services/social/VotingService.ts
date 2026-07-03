/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class VotingService {
  private proposals: GovernanceProposal[] = [];
  private listeners: ((proposals: GovernanceProposal[]) => void)[] = [];

  public onProposalsUpdated(listener: (proposals: GovernanceProposal[]) => void): () => void {
    this.listeners.push(listener);
    listener(this.proposals);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private emit() {
    this.listeners.forEach(l => l(this.proposals));
  }

  public async createProposal(title: string, description: string, category: string) {
    const proposal: GovernanceProposal = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      description,
      category,
      votesYes: 0,
      votesNo: 0,
      threshold: 51,
      expiresAt: Date.now() + 86400000,
      status: 'active'
    };
    this.proposals.push(proposal);
    this.emit();
  }

  public async castVote(voteId: string, option: string) {
    const proposal = this.proposals.find(p => p.id === voteId);
    if (!proposal || proposal.status !== 'active') return;

    if (option === 'yes') {
      proposal.votesYes++;
    } else {
      proposal.votesNo++;
    }
    
    // Check if threshold is met or max votes reached (simple logic for now)
    // Could add more complex logic for passing/rejecting
    
    this.emit();
  }
}

import { eventBus } from '../../engine/events/EventBus';

export interface GovernanceProposal {
  id: string;
  title: string;
  description: string;
  category?: string;
  votesYes: number;
  votesNo: number;
  threshold?: number;
  expiresAt: number;
  status: 'active' | 'passed' | 'rejected';
}

export const votingService = new VotingService();

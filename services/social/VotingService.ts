/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class VotingService {
  public castVote(voteId: string, option: string) {
    // Stub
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

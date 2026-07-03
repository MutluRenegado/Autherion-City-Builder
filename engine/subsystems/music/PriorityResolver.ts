/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicRequest } from './MusicTypes';
import { MusicPriority } from './MusicPriority';

export class PriorityResolver {
  private activeRequests: Map<string, MusicRequest> = new Map();

  public submitRequest(request: MusicRequest): MusicRequest | null {
    this.activeRequests.set(request.requesterId, request);
    return this.resolveHighestPriorityRequest();
  }

  public removeRequest(requesterId: string): MusicRequest | null {
    this.activeRequests.delete(requesterId);
    return this.resolveHighestPriorityRequest();
  }

  public resolveHighestPriorityRequest(): MusicRequest | null {
    let highest: MusicRequest | null = null;
    let maxPriority = -1;

    for (const req of this.activeRequests.values()) {
      const priority = typeof req.priority === 'number' ? req.priority : MusicPriority.Ambient;
      if (priority > maxPriority) {
        maxPriority = priority;
        highest = req;
      }
    }

    return highest;
  }

  public clear(): void {
    this.activeRequests.clear();
  }
}

export const priorityResolver = new PriorityResolver();

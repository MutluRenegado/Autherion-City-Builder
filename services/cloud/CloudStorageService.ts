/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class CloudStorageService {
  public async loadCityFromCloud(): Promise<any | null> {
    return null;
  }

  public startAutoSyncLoop(getStateCallback: () => any) {
    // Cloud sync stub
  }

  public async saveGame(grid: any, stats: any, history: any, currentGoal: any, aiEnabled: boolean, newsFeed: any): Promise<boolean> {
    return true;
  }
}

export const cloudStorageService = new CloudStorageService();

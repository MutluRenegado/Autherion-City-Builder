import { doc, setDoc, getDoc, collection } from 'firebase/firestore';
import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';

export interface CloudSavePayload {
  uid: string;
  grid: any;
  stats: any;
  economy: any;
  purchases: string[];
  history: any[];
  achievements: any[];
  savedAt: number;
}

export class CloudService {
  private static instance: CloudService;
  private isSyncing: boolean = false;
  private lastSyncTime: number = 0;
  private syncCount: number = 0;

  private constructor() {}

  public static getInstance(): CloudService {
    if (!CloudService.instance) {
      CloudService.instance = new CloudService();
    }
    return CloudService.instance;
  }

  public getSyncStats() {
    return {
      isSyncing: this.isSyncing,
      lastSyncTime: this.lastSyncTime,
      syncCount: this.syncCount
    };
  }

  /**
   * Synchronizes city progress to Firestore
   */
  public async saveCityToCloud(data: Omit<CloudSavePayload, 'uid' | 'savedAt'>): Promise<boolean> {
    this.isSyncing = true;
    
    // Lazy-authenticate if needed
    let user = firebaseService.getCurrentUser();
    if (!user && firebaseService.getFirebaseEnabled()) {
      user = await firebaseService.signInAnonymously();
    }

    const payload: CloudSavePayload = {
      uid: user ? user.uid : 'local-player-uid',
      ...data,
      savedAt: Date.now()
    };

    analyticsService.trackEvent('purchase_started', { item_type: 'cloud_sync_save' }); // Part of tracking lifecycle

    if (!firebaseService.getFirebaseEnabled() || !user) {
      // Mock Cloud Saving
      console.log("[CloudService] Firebase disabled/unauthenticated. Saving to Mock Cloud (localStorage simulate)...");
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem(`atherionhq_mock_cloud_save`, JSON.stringify(payload));
      this.lastSyncTime = Date.now();
      this.syncCount++;
      this.isSyncing = false;
      analyticsService.trackEvent('purchase_completed', { item_type: 'cloud_sync_save', mode: 'mock' });
      analyticsService.trackEvent('city_saved_cloud', { mode: 'mock' });
      return true;
    }

    try {
      const db = firebaseService.getFirestore();
      const userDocRef = doc(db, 'users_cities', user.uid);
      
      await setDoc(userDocRef, payload);
      
      console.log(`[CloudService] Successfully synced city to firestore for user: ${user.uid}`);
      this.lastSyncTime = Date.now();
      this.syncCount++;
      this.isSyncing = false;
      analyticsService.trackEvent('purchase_completed', { item_type: 'cloud_sync_save', mode: 'real' });
      analyticsService.trackEvent('city_saved_cloud', { mode: 'real' });
      return true;
    } catch (e: any) {
      this.isSyncing = false;
      analyticsService.logCrash('network', `Firestore Cloud Save failed: ${e.message}`);
      analyticsService.trackEvent('purchase_failed', { item_type: 'cloud_sync_save', reason: e.message });
      return false;
    }
  }

  /**
   * Retrieves city progress from Firestore
   */
  public async loadCityFromCloud(): Promise<CloudSavePayload | null> {
    this.isSyncing = true;
    
    let user = firebaseService.getCurrentUser();
    if (!user && firebaseService.getFirebaseEnabled()) {
      user = await firebaseService.signInAnonymously();
    }

    if (!firebaseService.getFirebaseEnabled() || !user) {
      // Mock Cloud Loading
      console.log("[CloudService] Firebase disabled/unauthenticated. Loading from Mock Cloud...");
      await new Promise(resolve => setTimeout(resolve, 600));
      this.isSyncing = false;
      const cachedSave = localStorage.getItem(`atherionhq_mock_cloud_save`);
      if (cachedSave) {
        analyticsService.trackEvent('city_loaded_cloud', { mode: 'mock' });
        return JSON.parse(cachedSave);
      }
      return null;
    }

    try {
      const db = firebaseService.getFirestore();
      const userDocRef = doc(db, 'users_cities', user.uid);
      const docSnap = await getDoc(userDocRef);

      this.isSyncing = false;
      if (docSnap.exists()) {
        const payload = docSnap.data() as CloudSavePayload;
        analyticsService.trackEvent('city_loaded_cloud', { mode: 'real', uid: user.uid });
        return payload;
      } else {
        console.log(`[CloudService] No cloud save document found for: ${user.uid}`);
        return null;
      }
    } catch (e: any) {
      this.isSyncing = false;
      analyticsService.logCrash('network', `Firestore Cloud Load failed: ${e.message}`);
      return null;
    }
  }
}

export const cloudService = CloudService.getInstance();

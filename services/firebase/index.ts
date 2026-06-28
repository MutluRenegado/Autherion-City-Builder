import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { 
  getAuth, 
  Auth, 
  signInAnonymously, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  User,
  updateProfile
} from 'firebase/auth';
import { analyticsService } from '../analytics';
import { validateFirebaseConfig, ValidationResult } from './configValidator';

// Raw config loaded for safe initialization
import configRaw from '../../firebase-config.json';

interface FirebaseServiceConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
}

const firebaseConfig: FirebaseServiceConfig = {
  apiKey: configRaw.apiKey,
  authDomain: configRaw.authDomain,
  projectId: configRaw.projectId,
  firestoreDatabaseId: (configRaw as any).firestoreDatabaseId,
  storageBucket: configRaw.storageBucket,
  messagingSenderId: configRaw.messagingSenderId,
  appId: configRaw.appId,
};

type AuthChangeCallback = (user: User | null) => void;

class FirebaseService {
  private static instance: FirebaseService;
  private app: FirebaseApp | null = null;
  private db: Firestore | null = null;
  private auth: Auth | null = null;
  private isFirebaseEnabled: boolean = true;
  private currentUser: User | null = null;
  private authListeners: AuthChangeCallback[] = [];
  private validationResult: ValidationResult;

  private constructor() {
    this.validationResult = validateFirebaseConfig();
    if (!this.validationResult.isValid) {
      console.warn("[Firebase] Config validation issues detected:", this.validationResult.errors);
      console.warn("[Firebase] Operating in hybrid/mock fallback mode until valid credentials are provided.");
      this.isFirebaseEnabled = false;
    }
  }

  public static getInstance(): FirebaseService {
    if (!FirebaseService.instance) {
      FirebaseService.instance = new FirebaseService();
    }
    return FirebaseService.instance;
  }

  public getValidationResult(): ValidationResult {
    return this.validationResult;
  }

  public setFirebaseEnabled(enabled: boolean) {
    this.isFirebaseEnabled = enabled;
  }

  public getFirebaseEnabled(): boolean {
    return this.isFirebaseEnabled;
  }

  public getApp(): FirebaseApp {
    if (!this.isFirebaseEnabled) {
      throw new Error("Firebase is disabled or unconfigured.");
    }
    if (!this.app) {
      try {
        if (getApps().length > 0) {
          this.app = getApp();
        } else {
          this.app = initializeApp(firebaseConfig as any);
        }
        console.log("[Firebase] Core App initialized successfully!");
      } catch (e: any) {
        this.isFirebaseEnabled = false;
        analyticsService.logCrash('loading', `Firebase App initialization failed: ${e.message}`);
        throw e;
      }
    }
    return this.app;
  }

  public getFirestore(): Firestore {
    this.getApp(); // ensure initialized
    if (!this.db) {
      try {
        if (firebaseConfig.firestoreDatabaseId) {
          this.db = getFirestore(this.getApp(), firebaseConfig.firestoreDatabaseId);
        } else {
          this.db = getFirestore(this.getApp());
        }
        console.log("[Firebase] Cloud Firestore initialized successfully!");
      } catch (e: any) {
        analyticsService.logCrash('loading', `Firestore initialization failed: ${e.message}`);
        throw e;
      }
    }
    return this.db;
  }

  public getAuth(): Auth {
    this.getApp(); // ensure initialized
    if (!this.auth) {
      try {
        this.auth = getAuth(this.getApp());
        onAuthStateChanged(this.auth, user => {
          this.currentUser = user;
          if (user) {
            console.log(`[Firebase Auth] Player active: ${user.uid} (${user.displayName || 'Anonymous'})`);
            analyticsService.trackEvent('session_start', { uid: user.uid, is_anonymous: user.isAnonymous });
          } else {
            console.log("[Firebase Auth] Player logged out.");
          }
          this.notifyAuthListeners(user);
        });
      } catch (e: any) {
        analyticsService.logCrash('loading', `Firebase Auth initialization failed: ${e.message}`);
        throw e;
      }
    }
    return this.auth;
  }

  public onAuthChanged(callback: AuthChangeCallback): () => void {
    this.authListeners.push(callback);
    // Immediately call with current state
    callback(this.currentUser);
    return () => {
      this.authListeners = this.authListeners.filter(cb => cb !== callback);
    };
  }

  private notifyAuthListeners(user: User | null) {
    this.authListeners.forEach(cb => cb(user));
  }

  public async signInAnonymously(): Promise<User | null> {
    if (!this.isFirebaseEnabled) {
      console.warn("[Firebase] Operating in Mock/Local mode. Skipping sign in.");
      return null;
    }

    try {
      const auth = this.getAuth();
      if (this.currentUser) return this.currentUser;

      const result = await signInAnonymously(auth);
      this.currentUser = result.user;
      return result.user;
    } catch (e: any) {
      analyticsService.logCrash('network', `Anonymous Auth SignIn failed: ${e.message}`);
      return null;
    }
  }

  public async registerWithEmail(email: string, pass: string, displayName: string): Promise<User | null> {
    if (!this.isFirebaseEnabled) return null;
    try {
      const auth = this.getAuth();
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      if (res.user && displayName) {
        await updateProfile(res.user, { displayName });
      }
      this.currentUser = res.user;
      return res.user;
    } catch (e: any) {
      analyticsService.logCrash('network', `Email registration failed: ${e.message}`);
      throw e;
    }
  }

  public async loginWithEmail(email: string, pass: string): Promise<User | null> {
    if (!this.isFirebaseEnabled) return null;
    try {
      const auth = this.getAuth();
      const res = await signInWithEmailAndPassword(auth, email, pass);
      this.currentUser = res.user;
      return res.user;
    } catch (e: any) {
      analyticsService.logCrash('network', `Email login failed: ${e.message}`);
      throw e;
    }
  }

  public async logout(): Promise<void> {
    if (!this.isFirebaseEnabled || !this.auth) return;
    try {
      await signOut(this.auth);
      this.currentUser = null;
    } catch (e: any) {
      console.error("[Firebase Auth] Logout error:", e);
    }
  }

  public getCurrentUser(): User | null {
    return this.currentUser;
  }
}

export const firebaseService = FirebaseService.getInstance();

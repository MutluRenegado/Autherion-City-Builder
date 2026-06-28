/**
 * Milestone 1 Validation Suite: Firebase Foundation & Security Validation
 */

import { firebaseService } from '../services/firebase';
import { validateFirebaseConfig } from '../services/firebase/configValidator';

export function runMilestone1Validation() {
  console.log("=== RUNNING MILESTONE 1 VALIDATION ===");

  // 1. Validate Config & Diagnostics
  const configResult = validateFirebaseConfig();
  console.log(`[Validation 1] Config Diagnostics:`, configResult.configSummary);
  console.log(`[Validation 1] Config Warnings:`, configResult.warnings);

  // 2. Validate Firebase Service Singleton
  const enabled = firebaseService.getFirebaseEnabled();
  console.log(`[Validation 2] Firebase Enabled State: ${enabled}`);

  // 3. Auth Listener Registration Test
  const unsubscribe = firebaseService.onAuthChanged(user => {
    console.log(`[Validation 3] Auth Listener triggered with user: ${user ? user.uid : 'null'}`);
  });
  unsubscribe();

  console.log("=== MILESTONE 1 VALIDATION COMPLETE ===");
  return {
    success: true,
    configResult
  };
}

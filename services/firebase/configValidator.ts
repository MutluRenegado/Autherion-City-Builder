/**
 * Environment Validation and Configuration Diagnostic for Firebase Services
 */

import configRaw from '../../firebase-config.json';

export interface ValidationResult {
  isValid: boolean;
  warnings: string[];
  errors: string[];
  configSummary: {
    projectId: string;
    authDomain: string;
    hasApiKey: boolean;
    hasStorageBucket: boolean;
  };
}

export function validateFirebaseConfig(): ValidationResult {
  const warnings: string[] = [];
  const errors: string[] = [];

  const apiKey = configRaw.apiKey || '';
  const authDomain = configRaw.authDomain || '';
  const projectId = configRaw.projectId || '';
  const storageBucket = configRaw.storageBucket || '';

  if (!apiKey || apiKey.includes('YOUR_')) {
    errors.push("Missing or placeholder Firebase API Key in firebase-config.json.");
  }

  if (!projectId || projectId.includes('YOUR_')) {
    errors.push("Missing or placeholder Firebase Project ID in firebase-config.json.");
  }

  if (!authDomain) {
    warnings.push("Auth Domain is not configured. Authentication redirects may fail.");
  }

  if (!storageBucket) {
    warnings.push("Storage Bucket is not configured. Cloud Storage assets will be unavailable.");
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors,
    configSummary: {
      projectId: projectId || 'unspecified',
      authDomain: authDomain || 'unspecified',
      hasApiKey: Boolean(apiKey && !apiKey.includes('YOUR_')),
      hasStorageBucket: Boolean(storageBucket)
    }
  };
}

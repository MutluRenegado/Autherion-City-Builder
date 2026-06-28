# Firebase Production Migration Checklist for AtherionHQ: City Builder

**Company:** ANM Digital Labs  
**Product:** AtherionHQ: City Builder  
**Website:** https://atherion.xyz  

---

## 📋 Pre-Migration Checklist (Temporary Firebase Config Maintained)

- [ ] **Create New Firebase Project**:
  - Console Project Name: `atherionhq-city-builder-prod`
  - Organization / Billing Account: ANM Digital Labs

- [ ] **Enable Required Firebase Services**:
  - [ ] Firebase Authentication (Anonymous + Email/Password Providers)
  - [ ] Cloud Firestore (Production Mode with database location set near primary player base)
  - [ ] Firebase Hosting (Targeting `atherion.xyz` domain or app subdomain)
  - [ ] App Check (reCAPTCHA v3 / Play Integrity)

- [ ] **Update Application Credentials**:
  - [ ] Replace `firebase-config.json` with new project credentials.
  - [ ] Update `.firebaserc` mapping from `skymetropolis-v1` to `atherionhq-city-builder-prod`.

- [ ] **Deploy Firestore Security Rules & Indexes**:
  - [ ] Execute `firebase deploy --only firestore:rules`
  - [ ] Deploy composite indexes for multi-tenant workspace collections

- [ ] **Configure Custom Domain**:
  - [ ] Add custom domain `play.atherion.xyz` or `atherion.xyz` to Firebase Hosting
  - [ ] Verify SSL certificate provisioning

- [ ] **Verify Tenant Isolation**:
  - [ ] Audit user and workspace collections for strict RBAC permission enforcement

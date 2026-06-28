---
## Document Metadata
* **Purpose:** Platform defense layers, reCAPTCHA, and authorization scopes
* **Scope:** OrionHQ Renewed Project
* **Owner:** Security Officer
* **Dependencies:** SECURITY_ARCHITECTURE.md
* **Related documents:** ACCESS_CONTROL.md
* **Last updated:** 2026-06-26
---

# Security Architecture Report

## Security Defense Layers

The OrionHQ security boundary relies on multiple verification gates:

```mermaid
graph TD
  Incoming["Incoming Request"] -->|Layer 1: DNS & SSL| Cloudflare
  Cloudflare -->|Layer 2: App Middleware| RateLimiting["IP Window Rate Limiting"]
  RateLimiting -->|Layer 3: Fraud Shield| reCAPTCHA["reCAPTCHA Enterprise Assessment"]
  reCAPTCHA -->|Layer 4: Credentials| FirebaseAuth["Firebase Authentication JWT Check"]
  FirebaseAuth -->|Layer 5: Database Gating| FirestoreRules["Firestore Collection Security Rules"]
```

### Key Gating Protocols
1. **reCAPTCHA Enterprise Verification:** Client signs in and requests verification token. Server requests cloud assessment and block bots scoring below 0.7.
2. **Fraud Defense Engine:** Progressive account lockout locks IP/email parameters for 1 hour after 5 consecutive password failure logs.
3. **Data Isolation:** All database collections require membership checks to verify requests contain correct workspace access.

---
## Document Metadata
* **Purpose:** Authentication gates, session lifecycles, and RBAC hierarchy
* **Scope:** OrionHQ Renewed Project
* **Owner:** Security Officer
* **Dependencies:** AUTH_ARCHITECTURE.md
* **Related documents:** RBAC.md
* **Last updated:** 2026-06-26
---

# Authentication Intelligence

## Authentication Gating Flow

The application blocks unauthenticated visitors using client-side listeners and Next.js middleware token checks:

### Login Flow Sequence
```mermaid
sequenceDiagram
  actor User
  participant Client as Login Page
  participant Firebase as Firebase Authentication
  participant Server as verify-recaptcha API
  
  User->>Client: Input credentials & Submit
  Client->>Server: Request Pre-flight and token assessment
  Server-->>Client: reCAPTCHA Score Verified (>0.7)
  Client->>Firebase: signInWithEmailAndPassword
  Firebase-->>Client: ID Token Returned
  Client->>Client: Redirect to /admin/dashboard
```

### Role Privilege Entitlements
* **Owner:** Direct full authority over Billing, API keys, team role elevations, and Workspace destruction.
* **Admin:** Workspace configuration adjustments, member additions, content reviews.
* **Manager:** Create content, organize calendars, invite contributors.
* **Editor:** Write articles, manage links, edit draft assets.
* **Contributor:** Create/edit draft posts (requires manager validation before publish).
* **Viewer:** Read-only dashboard KPIs and reports viewing.

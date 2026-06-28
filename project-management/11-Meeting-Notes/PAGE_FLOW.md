---
## Document Metadata
* **Purpose:** Redirect sequences and route flow maps
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** COMPLETE_ROUTE_MAP.md
* **Related documents:** NAVIGATION_TREE.md
* **Last updated:** 2026-06-26
---

# Application Page Flow

## Route Flow & Redirect Map

### Standard Authentication Redirects

```mermaid
graph TD
  Guest["Guest Visitor /"] -->|Auth Guard Check| Protected["/admin/* Pages"]
  Protected -->|Not Logged In| Login["/login"]
  Login -->|Authenticate Success| Dashboard["/admin/dashboard"]
  Signup["/signup"] -->|Register Account| Onboarding["/onboarding Wizard"]
  Onboarding -->|Create Profile & Workspace| Dashboard
```

### Navigation Flow Mappings
1. **Login Flow:** Pre-flight checks rate limits -> loads reCAPTCHA assessment -> signs into Firebase auth -> checks membership collection -> redirects to default workspace.
2. **Onboarding Wizard Flow:** Collects profile details -> triggers Firestore schema creations -> redirects to dashboard.

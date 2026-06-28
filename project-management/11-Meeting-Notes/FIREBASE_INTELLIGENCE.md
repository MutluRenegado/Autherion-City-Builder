---
## Document Metadata
* **Purpose:** Firestore collections, Storage configurations, and Security rules
* **Scope:** OrionHQ Renewed Project
* **Owner:** Database Admin
* **Dependencies:** DATABASE_SCHEMA.md
* **Related documents:** FIRESTORE_RULES.md
* **Last updated:** 2026-06-26
---

# Firebase Intelligence & DB Mappings

## Firestore Collections Schema

The Firestore database represents core product entities:

### Collections Inventory
1. **users:** User profile records containing email, active preferences, name, metadata.
2. **organizations:** Business tiers, billing invoices reference lists.
3. **workspaces:** Teams, workspaces, pricing plans, and usage limits.
4. **memberships:** Direct mapping between user profile IDs, workspaces, and RBAC roles.
5. **posts:** Article entries with scheduling status, content, campaigns, and publishing logs.

### Security Rules Configuration
* **Firestore:** Gated via rules (`firestore.rules`) that check `request.auth.uid` matches document paths or memberships database.
* **Storage:** Bucket rules (`storage.rules`) restrict uploads to media libraries matching workspace memberships.

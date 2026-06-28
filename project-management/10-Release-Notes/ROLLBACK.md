---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# ROLLBACK WORKFLOW (OrionHQ AI Framework v1.0)

This rollback workflow defines the recovery steps to execute if a regression or compilation failure is discovered.

---

## 1. STRATEGY FOR CODE ROLLBACK

* **Local Code Revert:** Revert active code changes in `OrionHQ-Renewed` using git:
  `git checkout -- [file_path]`
* **Database Rollback:** If Firestore schema or security rules were updated, restore `firestore.rules` to the previous version.
* **Index Revert:** Revert modifications in `firestore.indexes.json`.

---

## 2. RE-VALIDATION POST-ROLLBACK

Immediately after a rollback:
1. Run `npx tsc --noEmit` and `npm run build` to confirm the project builds.
2. Verify route protection at `/admin/dashboard` is intact.
3. Validate user authentication login flows.
4. Log details of the rollback in the **Regression Report**.

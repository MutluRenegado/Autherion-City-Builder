---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# COMPLETION CRITERIA (OrionHQ AI Framework v1.0)

This document outlines the definition of done (DoD) for all engineering tasks.

---

## 1. DEFINITION OF DONE (DoD)

A task is complete only when the following criteria are met:
1. **Compilation:** Next.js preview environment build (`npm run build`) runs successfully and builds static routes.
2. **Type Safety:** The TypeScript compiler (`tsc --noEmit`) reports zero errors.
3. **Style compliance:** ESLint checks run cleanly.
4. **Validation Matrix:** All test cases in the Validation Matrix pass.
5. **Change reports:** Modification, Validation, and Migration reports exist under `project-management/`.
6. **Git/VCS updates:** Git state is clean and all modifications are staged.
7. **CHANGELOG:** Project `CHANGELOG.md` is updated.

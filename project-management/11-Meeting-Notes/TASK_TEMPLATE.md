---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# Task Checklist - [Task ID/Name]

- `[ ]` **Step 1: Preparation & Review**
  - `[ ]` Read `AGENTS.md` and `MASTER_EXECUTION_PROTOCOL.md`.
  - `[ ]` Perform codebase search and audit.
  - `[ ]` Compare prototypes with Reference Repositories.
  - `[ ]` Generate Audit Report and Prototype Plan.
  - `[ ]` Wait for written designer / product engineer approval.

- `[ ]` **Step 2: Prototype**
  - `[ ]` Apply approved file modifications.
  - `[ ]` Avoid opportunistic refactoring.
  - `[ ]` Verify type safety and compiler checks.

- `[ ]` **Step 3: Verification & Quality Gate**
  - `[ ]` Run TypeScript check (`npx tsc --noEmit`).
  - `[ ]` Run ESLint check (`npm run lint`).
  - `[ ]` Run Next.js preview environment build (`npm run build`).
  - `[ ]` Perform runtime smoke testing.

- `[ ]` **Step 4: Reporting & Closure**
  - `[ ]` Write File Modification Report.
  - `[ ]` Write Validation Report.
  - `[ ]` Log database indices to Migration Report (if applicable).
  - `[ ]` Update Migration Manifest and CHANGELOG.

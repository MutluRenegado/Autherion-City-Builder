---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# TASK EXECUTION STANDARD (OrionHQ AI Framework v1.0)

This standard governs how task requests are analyzed, executed, and completed.

---

## 1. PRE-EXECUTION REQUIREMENTS

Prior to making any edits, the AI must verify:
* **Governance Reading:** Confirm that `AGENTS.md`, `MASTER_EXECUTION_PROTOCOL.md`, and all relevant request protocols have been loaded.
* **Environment Integrity:** Ensure that the local `.env.local` contains all keys required to run verification checks.
* **Dependency Audit:** Confirm that no unapproved npm packages are referenced.

---

## 2. CODE QUALITY STANDARDS

All code changes must satisfy the following constraints:
1. **Type Safety:** Never use implicit `any` types. Provide explicit interfaces or type casts.
2. **React Rules of Hooks:** Always declare hooks unconditionally at the top of functional components.
3. **No Placeholders:** All code paths must be fully functional. Do not include mock behaviors or incomplete statements.
4. **Layout Hierarchy Consistency:** All pages must use layout shell definitions that map to semantic tokens.

---

## 3. POST-EXECUTION CHECKLIST

* Run the TypeScript check command.
* Run the Next.js preview environment build command.
* Generate all project-management reports.
* Update the migration manifest and project CHANGELOG.

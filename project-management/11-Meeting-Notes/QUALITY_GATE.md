---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# QUALITY GATE (OrionHQ AI Framework v1.0)

This document defines the Quality Gates governing the project lifecycle.

---

## 1. GATE 1: PLANNING & DESIGN (PRE-IMPLEMENTATION)
* **Criteria:**
  * Specification is fully parsed.
  * Search of Reference 1, 2, and 3 is complete.
  * Technical Prototype Plan is generated.
  * **Written approval from the designer / product engineer is granted.**

---

## 2. GATE 2: CODE VERIFICATION (POST-IMPLEMENTATION)
* **Criteria:**
  * All TypeScript compile checks pass.
  * Next.js preview environment build succeeds without warnings.
  * ESLint check passes with zero style violations.
  * No code placeholders or `// TODO` statements exist.

---

## 3. GATE 3: SYSTEM VALIDATION (PRE-RELEASE)
* **Criteria:**
  * Smoke test checks for auth routing, database rules, and billing sync pass.
  * Project CHANGELOG.md is updated.
  * Migration manifest details are logged.
  * All final reports are written to the `project-management/` directory.

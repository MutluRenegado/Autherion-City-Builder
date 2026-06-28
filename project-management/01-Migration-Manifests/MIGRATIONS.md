---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# MIGRATION WORKFLOW (OrionHQ AI Framework v1.0)

This workflow governs all database and security rule migrations.

---

## 1. CHANGE CONTROL AND IMPACT ASSESSMENT

* Prior to altering Firestore security rules (`firestore.rules`) or database structures:
  1. Assess the blast radius.
  2. Estimate regression risk.
  3. Formulate a rollback plan.
  4. Request written approval from the designer / product engineer.

---

## 2. FIRESTORE INDEX & SECURITY RULE INTEGRATION

* **Security rules validation:** Check for rule syntax and compile-check security behaviors.
* **Index updates:** Record any compound index modifications in `firestore.indexes.json`.

---

## 3. MIGRATION MANIFEST UPDATE

* Every database modification must be logged in `.agents/10 - Migration Manifest.md`.
* State index versions, date, author, description, and rollback steps.
* Write a **Migration Report** detailing the outcome.

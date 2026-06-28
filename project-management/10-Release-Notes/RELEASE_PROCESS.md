---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# RELEASE WORKFLOW (OrionHQ AI Framework v1.0)

This workflow defines the steps for releasing modifications to preview environment.

---

## 1. PRE-RELEASE REQUIREMENTS

Before declaring a change ready for preview release:
1. All **Validation Pipeline** checks must pass (Type-check, Lint, Build).
2. The project must compile successfully without warnings.
3. No open bugs or critical alerts can remain.

---

## 2. RELEASING CHANGES

* **Step 1: Build:** Run a final Next.js preview environment compile.
* **Step 2: CHANGELOG Update:** Document version changes, added features, bugfixes, and security improvements in the project root `CHANGELOG.md` (or relevant changelog file).
* **Step 3: Reporting:** Generate a **Preview Release Report** outlining Preview Preview Release Notes and metadata.

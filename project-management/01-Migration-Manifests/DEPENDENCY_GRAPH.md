---
## Document Metadata
* **Purpose:** Restricts import coupling
* **Scope:** Dependencies
* **Owner:** Lead Architect
* **Dependencies:** PROJECT_STRUCTURE.md
* **Related documents:** MODULE_ARCHITECTURE.md
* **Last updated:** 2026-06-26
---

# Dependency Graph Guidelines

## Description
Modules must not cross-import code directly from other module subfolders without clean exports.

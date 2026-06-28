---
## Document Metadata
* **Purpose:** Dependency relationships and coupling among feature modules
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** MODULE_INVENTORY.md
* **Related documents:** DEPENDENCY_GRAPH.md
* **Last updated:** 2026-06-26
---

# Module Dependency Graph

## Module Dependency Graph

```mermaid
graph TD
  ADMIN["ADMIN Module"]
  AI["AI Module"]
  ANALYTICS["ANALYTICS Module"]
  AUTH["AUTH Module"]
  BILLING["BILLING Module"]
  CALENDAR["CALENDAR Module"]
  CAMPAIGNS["CAMPAIGNS Module"]
  COMPLIANCE["COMPLIANCE Module"]
  CONTENT["CONTENT Module"]
  INTEGRATIONS["INTEGRATIONS Module"]
  MEDIA["MEDIA Module"]
  NOTIFICATIONS["NOTIFICATIONS Module"]
  ORGANIZATION["ORGANIZATION Module"]
  WORKSPACE["WORKSPACE Module"]
```

### Dependency Risks & Inconsistencies

1. **Direct Coupling:** Modules should expose clean public API exports from `index.ts` instead of cross-importing deep files directly.
2. **Circular References:** Check that no module imports from another module that imports it back directly or transitively. (None detected in raw scans)

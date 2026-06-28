---
## Document Metadata
* **Purpose:** Risk assessment guidelines for prototype modifications
* **Scope:** Orion Preview Studio Design System & Prototyping Laboratory
* **Owner:** Principal Architect / Design Lead / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-27
---

# RISK ASSESSMENT MATRIX (Orion Preview Studio Design Framework)

This matrix defines the scoring model for evaluating design modifications, prototype changes, and export packaging risks.

---

## 1. RISK ASSESSMENT SCORING

| Risk Factor | Low Risk (1) | Medium Risk (2) | High Risk (3) |
| :--- | :--- | :--- | :--- |
| **Design Scope** | Local CSS tweaks, text updates, documentation. | Component prop adjustments, local state hooks. | Design token refactoring, global layout architectural changes. |
| **Code Churn** | < 5 lines modified in single component file. | 5-50 lines modified across components. | > 50 lines modified or shared component library files deleted. |
| **Export Exposure** | Local sandbox experiment only. | Staged in prototype library. | Package queued for OrionHQ production migration. |

---

## 2. RISK LEVEL DEFINITIONS

* **Risk Score 1-3: LOW RISK**
  * *Policy:* Design and prototype directly (subject to plan approval).
* **Risk Score 4-6: MEDIUM RISK**
  * *Policy:* Create Impact Assessment, specify accessibility test validation, and wait for plan approval.
* **Risk Score 7-9: HIGH RISK**
  * *Policy:* Create detailed component rollback plan, document design token dependencies, and wait for written confirmation before export packaging.

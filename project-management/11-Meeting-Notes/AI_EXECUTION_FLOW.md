---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# AI EXECUTION FLOW (OrionHQ AI Framework v1.0)

This document outlines the operational flow diagram and state machine of the OrionHQ Engineering Agent. Every task MUST follow this path.

---

## 1. FLOW CHART

```text
Receive Task
   │
   ▼
Read AGENTS.md & MASTER_EXECUTION_PROTOCOL.md
   │
   ▼
Read All Relevant Governance Documents (.agents/*)
   │
   ▼
Audit Current Prototype (Search codebase for matches)
   │
   ▼
Reference Repository Audit & Comparison
   ├── Search Reference Repository 1
   ├── Search Reference Repository 2
   └── Search Reference Repository 3
   │
   ▼
Compare Prototypes & Select Strongest Base
   │
   ▼
Produce Audit Report (project-management/audits/)
   │
   ▼
Produce Technical Prototype Plan (project-management/plans/)
   │
   ▼
[GATE] WAIT FOR WRITTEN APPROVAL FROM DEVELOPER
   │
   ▼ (Approved)
Implement Changes (Clean, type-safe modifications)
   │
   ▼
[GATE] Run Validation Pipeline (Build, Compile, Lint, Tests)
   │
   ▼ (All Pass)
Generate & Store Completion Reports
   ├── File Modification Report
   ├── Validation Report
   ├── Regression Report
   └── Migration Report
   │
   ▼
Update Documentation & Migration Manifest
   │
   ▼
Update CHANGELOG
   │
   ▼
Task Complete
```

---

## 2. STATE MACHINE CONSTRAINTS

* **State: IDLE:** Waiting for a designer / product engineer instruction.
* **State: AUDITING:** Read-only analysis. No file modifications are permitted in this state.
* **State: PLANNING:** Writing documentation, plan artifacts, and templates.
* **State: AWAITING_APPROVAL:** Execution is blocked. The agent must yield control and wait for explicit confirmation to proceed.
* **State: IMPLEMENTING:** Making active code changes. Restricted to files declared in the approved Prototype Plan.
* **State: VALIDATING:** Running check suites. If any check fails, transition back to `IMPLEMENTING`.
* **State: REPORTING:** Generating project-management metadata.
* **State: DONE:** Task is complete. Yield results.

---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# DECISION TREE (OrionHQ AI Framework v1.0)

This decision tree guides the AI through architectural choices, package integrations, and designer / product engineer escalation thresholds.

---

## 1. FEATURE INTEGRATION AND COMPONENT RECOVERY

```text
Requirement: New Feature
   │
   ▼
Does this feature/module already exist in Reference Repositories?
   ├── YES ──► Search Reference 1, 2, and 3
   │             │
   │             ▼
   │           Is one prototype preview environment-ready?
   │             ├── YES ──► Import, adapt, and merge unique functions into Renewed.
   │             └── NO  ──► Extract stable parts, rewrite missing parts, and merge.
   │
   └── NO  ──► Design new component following OrionHQ Design System tokens.
```

---

## 2. PACKAGE DEPENDENCY MANAGEMENT

```text
Requirement: Third-Party Utility needed
   │
   ▼
Is the utility already present in target package.json dependencies?
   ├── YES ──► Import existing package.
   └── NO  ──► Can it be implemented natively/trivially with vanilla TS/JS?
                 ├── YES ──► Write native utility helper.
                 └── NO  ──► STOP. Document dependency requirement. Request approval.
```

---

## 3. DEVELOPER ESCALATION THRESHOLDS

* **Escalate immediately if:**
  * Firebase, Firestore, or Storage security rules need modifications.
  * Environment configuration variables in `.env.local` are missing or require updates.
  * System architecture or core directories are impacted.
* **Proceed autonomously (subject to plan approval) if:**
  * Fixing UI bugs, alignment issues, or typescript compiler warnings.
  * Implementing standard client-side components that consume existing hooks.

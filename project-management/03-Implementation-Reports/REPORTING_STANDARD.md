---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# REPORTING STANDARD (OrionHQ AI Framework v1.0)

This standard defines the reporting rules, formats, and repository paths for task documentation.

---

## 1. DIRECTORY STRUCTURE

All report assets must reside inside the `project-management/` directory at the project root:

```text
project-management/
├── audits/
│   └── audit_[task_id].md
├── plans/
│   └── plan_[task_id].md
├── modifications/
│   └── mod_[task_id].md
├── validations/
│   └── val_[task_id].md
└── preview releases/
    └── rel_[task_id].md
```

---

## 2. REPORT DESCRIPTIONS

* **Audit Report:** Documenting existing code analysis and reference repository comparison.
* **Prototype Plan:** Tech spec mapping proposed edits and open architectural questions.
* **File Modification Report:** Listing modified files, specific code diffs, reasons, and security profiles.
* **Validation Report:** Detailing types check logs, preview environment compilation results, and smoke test status.
* **Regression Report:** Identifying potential system regressions and mitigation steps.
* **Migration Report:** Recording Firestore schema and index additions.

---

## 3. COMPLIANCE RULES

* **Prompt Delivery:** All reports must be completed and written to disk *before* asking the designer / product engineer to complete the task.
* **No batched updates:** Compile reports separately for each micro-task or bugfix. Do not merge unrelated files in a single report.

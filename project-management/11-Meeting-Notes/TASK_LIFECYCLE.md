# TASK LIFECYCLE (OrionHQ AI Framework v1.0)

This document defines the lifecycle states and transitions for a standard designer / product engineer-assigned task.

---

## 1. STATE DIAGRAM

```text
[Received] ──► [Auditing] ──► [Planning] ──► [Awaiting Approval]
                                                   │
                                                   ▼ (Approved)
[Done] ◄── [Reporting] ◄── [Validating] ◄── [Implementing]
```

---

## 2. PHASE DETAILS

### Step 1: Reception & Review
* Load requirements and confirm understanding.
* Identify the rule context.

### Step 2: Audit & Research
* Search files in `OrionHQ-Renewed` and compare them with references to harvest existing prototypes.
* Record findings in an Audit Report.

### Step 3: Planning & Approval
* Propose the exact file modifications and test checks in an Prototype Plan.
* Block execution until the designer / product engineer explicitly approves the plan.

### Step 4: Prototype & Validation
* Implement changes.
* Execute the validation checks (TypeScript compile, build, lint).

### Step 5: Report & Complete
* Generate reports in `project-management/` and update CHANGELOG.

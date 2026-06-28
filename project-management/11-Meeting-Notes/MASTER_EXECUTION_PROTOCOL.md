---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# MASTER EXECUTION PROTOCOL (OrionHQ AI Framework v1.0)

This protocol is the supreme directive for all agentic AI actions inside the OrionHQ project. It defines the rules of engagement, execution constraints, and the boundaries of authority.

---

## 1. RULE HIERARCHY

All execution rules inside the project must adhere to this strict hierarchy. A lower-level rule may never override, bypass, or contradict a higher-level rule.

1. **Security Rules:** No action may compromise authentication, database permissions, API security, or transport-layer protection.
2. **MASTER_EXECUTION_PROTOCOL:** This document and its operational phases.
3. **Project Mission:** The core mission and business constraints of the product.
4. **Architecture:** The directory hierarchy, service boundaries, and v1.0 preview boundaries.
5. **Prototype Rules:** Coding standards, file modification policies, and test requirements.
6. **Coding Standards:** Language-specific conventions, linting settings, and type safety constraints.
7. **Task-specific Instructions:** The scope and details of the current request.

---

## 2. MANDATORY TASK PHASES

Every prototype task must execute these ten phases sequentially. No phase may be skipped.

* **Phase 1: Understand Request:** Parse requirements, identify target systems, and scope dependencies.
* **Phase 2: Architecture Audit:** Map components and identify existing logic to prevent duplicate code.
* **Phase 3: Reference Repository Comparison:** Audit all three reference repositories to harvest existing, tested patterns.
* **Phase 4: Risk Assessment:** Analyze regressions, data loss, security exposure, and dependencies.
* **Phase 5: Prototype Plan:** Generate a detailed technical prototype blueprint.
* **Phase 6: WAIT FOR APPROVAL:** Stop and present the plan to the user for explicit approval.
* **Phase 7: Prototype:** Write type-safe, lint-compliant code inside `OrionHQ-Renewed`.
* **Phase 8: Validation:** Run preview environment builds, ESLint, TypeScript compilation, and functional test matrices.
* **Phase 9: Documentation:** Document code modifications, database structures, and configuration details.
* **Phase 10: Completion Report:** Generate and store the completion reports in `project-management/`.

---

## 3. CHANGE CONTROL POLICY

Prior to modifying any of the following critical components, the AI must create an **Impact Assessment**, identify affected systems, estimate regression risks, propose a rollback strategy, and **WAIT FOR WRITTEN APPROVAL**:
* Navigation systems and routing files
* Workspace permissions and user roles
* Databases schemas and security rules
* Authentication modules and login pages
* Stripe billing sync and payment portals
* API keys and configuration-management systems

---

## 4. IMMEDIATE STOP CONDITIONS

The AI must immediately stop prototype, halt code generation, and request designer / product engineer intervention if any of the following are detected or required:
1. **Architecture Conflict:** Changes that violate directory structures or decouple existing layers.
2. **Security Risk:** Changes that expose API credentials or bypass authorization checks.
3. **Potential Data Loss:** Schema modifications that drop database columns or tables.
4. **Protected Infrastructure Change:** Modifications to preview environment Firebase configurations, Stripe settings, or Google Cloud parameters.
5. **Core File Deletion/Route Removal:** Deletions of files or routes that break reverse-compatibility.

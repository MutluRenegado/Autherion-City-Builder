---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# IMPLEMENTATION PIPELINE (OrionHQ AI Framework v1.0)

This document maps the technical prototype pipeline. It details how requirements are translated into code and verified for compliance.

---

## 1. COMPONENT SPECIFICATION ANALYSIS

Before coding, analyze:
* **Feature specification:** What is the business goal?
* **UI/UX specs:** Design tokens, layout surface levels, and typography hierarchy.
* **Component architecture:** Functional components, contexts, or API routing.

---

## 2. REFERENCE REPOSITORY AUDIT

The AI must search Reference 1, 2, and 3 to verify if a feature or component already exists:
1. **Search:** Query files, hooks, or assets matching the feature definition.
2. **Select:** Evaluate the prototypes and select the most stable, secure, and performant prototype as a base.
3. **Adapt:** Import and refactor code to integrate into the newer `OrionHQ-Renewed` architecture. Do not perform opportunistic rewrites.

---

## 3. FILE MODIFICATION PROTOCOL

When editing files:
* **Preserve comments:** Never delete existing inline documentation or file headers.
* **Granular edits:** Use search-and-replace tools for small edits. Avoid replacing entire files unless completely new.
* **No placeholders:** Write complete logic. Never output `// TODO: Implement later`.
* **Zero code movement:** Keep functions in their original order unless architecture requires reordering.

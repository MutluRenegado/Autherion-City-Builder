---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# ENGINEERING WORKFLOW (OrionHQ AI Framework v1.0)

This document describes the engineering workflows for environment alignment, branch management, and designer / product engineer-AI collaboration.

---

## 1. WORKSPACE COORDINATION

The OrionHQ workspace consists of four defined directories:
1. **Target Repo:** `OrionHQ-Renewed` (The only writable repository containing active preview environment code).
2. **Reference 1:** `OrionHQ-Reference1` (Read-only. Source of the stable navigation, preview framework, and compliance structures).
3. **Reference 2:** `OrionHq-Reference2` (Read-only. Supplemental modules and components).
4. **Reference 3:** `ORIONHQ -Reference3` (Read-only. Core layout layouts and theme resources).

*The AI must never write code or modify files in any Reference directory.*

---

## 2. BRANCH AND ENVIRONMENT LIFECYCLE

* **Dev Environment:** Local designer / product engineer preview must be enabled using mock context parameters to allow staging verification without hitting actual billing gates or authenticating via external identity providers.
* **Preview Environment:** Strictly requires validated third-party connections (Firebase, Stripe, reCAPTCHA Enterprise).
* **Environment Variables:** All local secrets must reside in `.env.local`. Never check this file into git. Never rename, recreate, or expose variables prefix-matched with GCP or Google Cloud keys.

---

## 3. COLLABORATION WORKFLOW

1. **Step-by-Step Execution:** Do not batch unrelated tasks together. Complete one feature, bugfix, or refactoring step at a time.
2. **Type Safety Verification:** Run local TypeScript compilation after every modification. Do not wait for a full build step to verify minor syntax checks.
3. **Approval Gates:** The AI must pause and present details of proposed changes for code review before altering files.

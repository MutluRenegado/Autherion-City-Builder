---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# VALIDATION MATRIX (OrionHQ AI Framework v1.0)

This matrix defines the check coverage required for all core system modifications.

---

## 1. SYSTEM COVERAGE MATRIX

| System Category | Validation Method | Verification Scenario |
| :--- | :--- | :--- |
| **Routing** | Client-side Router Check | Access `/admin` paths as guest. Ensure instant redirect to `/login`. |
| **Permissions** | RBAC verification | Verify manager, admin, editor, contributor, viewer respect workspace rules. |
| **Authentication** | Firebase Auth Checks | Verify login with email/password, Google Auth, sign out, and persistent login. |
| **reCAPTCHA** | GCP REST API Check | Verify that risk assessments gate automated requests. |
| **Billing** | Stripe Webhook Check | Verify Stripe Checkout redirection and webhook synchronization. |
| **Firestore** | Security Rules Verification | Test Firestore read/write permissions from authenticated/unauthenticated scopes. |

---

## 2. REPORT COMPLIANCE

Every validation run must document output logs in a **Validation Report** prior to task closure.

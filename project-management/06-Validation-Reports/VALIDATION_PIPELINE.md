---
## Document Metadata
* **Purpose:** Process guidelines for this system
* **Scope:** OrionHQ renew framework
* **Owner:** Principal Architect / AI Agent
* **Dependencies:** None
* **Related documents:** INDEX.md
* **Last updated:** 2026-06-26
---

# VALIDATION PIPELINE (OrionHQ AI Framework v1.0)

This validation pipeline details the check suites that must be executed to protect the target codebase from regressions.

---

## 1. COMPILING AND STATIC VERIFICATION

Run the following commands in sequence to verify code health:
1. **Type Safety:**
   `powershell -ExecutionPolicy Bypass -Command "npx tsc --noEmit"`
   *Ensures zero TypeScript compiler warnings or errors.*
2. **Linting Rules:**
   `powershell -ExecutionPolicy Bypass -Command "npm run lint"`
   *Validates ESLint style rules and react hook lifecycle alignment.*
3. **Preview Environment Compiling:**
   `powershell -ExecutionPolicy Bypass -Command "npm run build"`
   *Builds preview environment bundles and tests static route generation.*

---

## 2. RUNTIME AND SYSTEM INTEGRATION VALIDATION

Verify system functionality using the following integration checks:
* **Route Validation:** Access `/admin/dashboard` as an unauthenticated guest. Ensure the client-side router redirects immediately to `/login`.
* **Authentication Validation:** Test credential-based logins. Verify that failed attempts trigger pre-flight lockouts.
* **reCAPTCHA Validation:** Confirm that the assessment endpoint queries Google Cloud APIs correctly and applies correct threshold gating.
* **Stripe Validation:** Verify that plan changes redirect to Stripe Checkout and the webhook updates subscription records.
* **Firestore Validation:** Verify that client reads and writes respect security rules and do not throw permission errors.

---

## 3. REGRESSION GATE POLICY

If any validation step fails:
1. **STOP:** Immediately halt the task.
2. **Investigate:** Isolate the regression cause from recent changes.
3. **Rollback/Fix:** Revert code or fix compilation before running validation tests again.

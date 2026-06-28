# ORIONHQ — Preview Preview Release Plan

**Date:** June 27, 2026  
**Status:** Operational Sprint & Effort Allocation Plan  

---

## 1. Preview Release Schedule & Resource Estimates

| Preview Release Horizon | Scope | Total Items | Total Est. Effort | Target Availability |
| :--- | :--- | :---: | :---: | :---: |
| **Launch Preview Release** | Short-Form Video APIs, Promo Checkout, UX Empty States | 4 Items | 8 Dev Days | Immediate Launch |
| **Version 1.1** | White-Label PDFs, Canva Import, AI Competitor Benchmarking | 3 Items | 12 Dev Days | Launch + 30 Days |
| **Version 1.2** | Evergreen Recycler, ML Timing Predictor, Tech Debt Polish | 3 Items | 10 Dev Days | Launch + 60 Days |
| **Version 2.0 / Ent.**| SAML SSO, SCIM Provisioning, Autonomous Orion AI Pods | 3 Items | 21 Dev Days | Launch + 120 Days |

---

## 2. Preview Release Execution Criteria

- Zero breaking changes allowed on live multi-tenant workspace data during incremental preview releases.
- All API expansions must maintain automated `npx tsc --noEmit` type compilation pass standards.

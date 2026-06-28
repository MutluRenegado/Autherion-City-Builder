# ORIONHQ — DEPENDENCY MATRIX

**Date:** June 27, 2026  
**Status:** Prototype Sequence Dependency Spec  

---

## 1. Sequence Flow & Technical Blockers

```text
[Social OAuth Engine] ────► ORION-0001 (TikTok Video API)
                          ► ORION-0002 (Instagram Reels API)

[Recharts / Analytics Engine] ──► ORION-0005 (White-Label PDF Exporter)

[Scheduler Engine] ──► ORION-0008 (Evergreen Content Recycler)
                   ──► ORION-0009 (ML Optimal Timing Predictor)

[Firebase Auth Enterprise] ──► ORION-0010 (SAML 2.0 SSO)
                           ──► ORION-0011 (SCIM Provisioning)
```

---

## 2. Critical Path Dependencies

- **Social OAuth Container Engine**: Blocks both TikTok and Instagram Reels video uploads; must be completed first during launch sprint.
- **Scheduler Engine Locks**: Block both evergreen recycling and algorithmic timing predictions.

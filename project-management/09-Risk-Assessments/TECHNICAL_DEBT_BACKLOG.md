# ORIONHQ — TECHNICAL DEBT BACKLOG

**Date:** June 27, 2026  
**Status:** Engineering Quality & Maintenance Log  

---

## 1. Technical Debt Refactoring Items

1. **ORION-0013: Firestore Security Rules Helper Consolidation**
   - Streamline sub-collection helper routines in `firestore.rules` to reduce rule evaluation steps.
2. **Telemetry Sampling Rate Calibration**
   - Add configurable sampling thresholds in `telemetryManager.ts` to optimize AI latency trace logging during high-traffic enterprise peaks.
3. **Chrome Extension Direct API Parity**
   - Refactor prototype extension code in `src/lib/linkedin` to mirror serverless OAuth token refreshment patterns.

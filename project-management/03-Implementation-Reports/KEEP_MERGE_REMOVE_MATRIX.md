# ORIONHQ CONSOLIDATION — KEEP / MERGE / REMOVE MATRIX

**Date:** June 27, 2026  
**Status:** Completed  

---

## 1. Keep / Merge / Remove Summary Table

| Subsystem / Component | Classification | Action Taken | Rationale |
| :--- | :--- | :--- | :--- |
| **Content Planner & Calendar** | **KEEP** | Preserved & Optimized | Core requirement for visual scheduling. |
| **Post Composer & Queue** | **KEEP** | Preserved & Optimized | Primary publishing pipeline. |
| **Orion AI Studio & Voice** | **KEEP** | Preserved & Optimized | Key value differentiator against competitors. |
| **Workspace Multi-Tenancy** | **KEEP** | Preserved & Hardened | Essential for agency client isolation. |
| **Analytics & Reports** | **KEEP** | Preserved & Optimized | Required for ROI verification. |
| **Audit Logs & Governance** | **KEEP** | Preserved & Hardened | Required for enterprise InfoSec compliance. |
| **Dashboard Views** | **MERGE** | Merged `Dashboard2` into `Dashboard` | Unified single preview environment dashboard rendering. |
| **Navigation & Resolvers** | **MERGE** | Synchronized `routes.ts` & `menu.config.json` | Eliminated split route declarations. |
| **Workflow Shells** | **MERGE** | Unified into `WorkflowShell.tsx` | Standardized header & draft auto-saving. |
| **Marketplace & Apps Catalog** | **REMOVE** | Completely Deleted (`/admin/apps`) | Eliminated multi-product platform confusion. |
| **Add-on Repos & Widgets** | **REMOVE** | Completely Deleted (`addonRepo.ts`, `widget.workflow.ts`) | Streamlined core social workflows. |
| **Sandbox & DB Consoles** | **REMOVE** | Completely Deleted (`/admin/sandbox`, `/admin/database`) | Removed internal designer / product engineer testbeds. |
| **Legacy Backup Files** | **REMOVE** | Completely Deleted (`.backup` files, `landing - Copy`) | Eliminated dead code and stale assets. |

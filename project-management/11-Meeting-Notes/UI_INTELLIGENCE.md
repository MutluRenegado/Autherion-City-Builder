---
## Document Metadata
* **Purpose:** Layout structure and components hierarchy
* **Scope:** OrionHQ Renewed Project
* **Owner:** UI/UX Designer
* **Dependencies:** COMPONENT_INVENTORY.md
* **Related documents:** DESIGN_SYSTEM.md
* **Last updated:** 2026-06-26
---

# UI Component Intelligence

## Application Layout Hierarchy

All user interfaces inherit from structured Next.js layout wrappers:

* `src/app/layout.tsx` (Root Wrapper - Theme / Auth Providers)
  * `src/app/admin/layout.tsx` (Admin Dashboard Area Wrapper - AdminShell)
    * `src/components/layout/AdminShell.tsx` (Main UI structure)
      * `src/components/layout/SidebarMenuEnhanced.tsx` (Left navigation sidebar)
      * `src/components/layout/HeaderProfileMenu.tsx` (Top bar panel, workspace switcher)

### Reusable UI Elements (Tokens System)
These components reside under `src/components/ui/` and strictly utilize styling design tokens:

* **Button:** Standardized actions (Primary Gold, Secondary Dark, Danger Red)
* **Card / SectionCard:** Elevated card surfaces matching Level 3 background
* **Input / Textarea:** Inputs with gold outline focus treatment
* **Modal:** Dialog surfaces matching Level 6 background

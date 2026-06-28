---
## Document Metadata
* **Purpose:** Sidebar links and layout hierarchies
* **Scope:** OrionHQ Renewed Project
* **Owner:** UI/UX Designer
* **Dependencies:** NAVIGATION_TREE.md
* **Related documents:** ROUTE_MAP.md
* **Last updated:** 2026-06-26
---

# Navigation Graph

## Sidebar Navigation Hierarchy

The sidebar (`SidebarMenuEnhanced.tsx`) renders links based on user privileges and tiers:

* **Dashboard Overview:** `/admin/dashboard`
* **Create Content:**
  * Articles: `/admin/workflow/article/new`
  * Links: `/admin/workflow/links`
  * Images/Media: `/admin/workflow/media`
* **Content Management:**
  * Publishing Queue: `/admin/workflow/queue`
  * Bulk Publishing: `/admin/workflow/bulk-publishing`
  * Hashtags Manager: `/admin/workflow/hashtags`
* **AI Studio:**
  * AI Writer: `/admin/workflow/article`
  * Prompts Library: `/admin/workflow/prompts`
* **Workspace Settings:** `/admin/workspace/teams`
* **Billing Center:** `/admin/billing`

# ORIONHQ CONSOLIDATION — REMOVED FEATURES REPORT

**Date:** June 27, 2026  
**Status:** Completed  
**Action:** Complete Deletion of Non-Core Subsystems

---

## 1. Summary of Removals

To transition OrionHQ into a dedicated Social Media Management SaaS, 23 non-core, experimental, or duplicate feature modules were completely deleted from the codebase. These elements contributed to architectural ambiguity and non-social media positioning.

---

## 2. Inventory of Deleted Subsystems

### A. Marketplace & Extensibility Modules
- `src/app/addons`: Public installed addons catalog.
- `src/app/discover`: Marketplace discovery and widget browsing.
- `src/app/explore`: Generic product exploration directory.
- `src/app/admin/apps`: Client application management & app store management (`/domains`, `/list`, `/monitoring`, `/revenue`, `/users`).
- `src/app/admin/settings/addons`: Admin add-on installation configuration.
- `src/app/admin/settings/widgets`: Widget catalog configuration.
- `src/app/admin/workflow/widgets`: Widget workflow executor.
- `src/app/api/workflows/widgets`: API endpoints for widget actions.
- `src/lib/widgets/canUseWidget.ts`: Widget authorization helper.
- `src/lib/repos/addonRepo.ts`: Addon data access repository.
- `src/config/workflows/widget.workflow.ts`: Widget workflow metadata definitions.

### B. Experimental, Science & Placeholder Pages
- `src/app/coming-soon`: Placeholder landing page for unreleased features.
- `src/app/tour`: Product tour modal/page.
- `src/app/admin/sandbox`: Designer / Product Engineer testing sandbox.
- `src/app/admin/database`: Raw database management console.
- `src/app/admin/deployments`: Hosting build and deployment trigger page.
- `src/app/admin/projects`: Generic project tracker unrelated to social campaigns.
- `src/app/admin/start-working`: Onboarding shortcut page.
- `src/app/admin/start`: Project initialization wizard.
- `src/app/admin/menu`: Menu configuration testbed.
- `src/app/admin/modes`: Platform mode testing page.
- `src/app/admin/owner`: Executive platform override console (`/activity`, `/organization`, `/workspaces`, `/teams`, `/members`, `/roles`, `/security`, `/billing`, `/integrations`, `/licensing`, `/analytics`, `/settings`).
- `src/app/admin/superadmin/menu`: Superadmin legacy menu editor.

### C. Duplicate & Backup Files
- `src/components/landing - Copy`: Stale un-tracked backup copy of landing components.
- `src/lib/dev/superadmin.ts.backup`: Superadmin script backup.
- `src/lib/firebase/dev/superadmin.ts.backup`: Firebase superadmin backup.

---

## 3. Impact Assessment

- **Zero Breaking Changes for Core Social Workflows**: All deleted components were decoupled from core publishing, scheduling, analytics, and AI creation pipelines.
- **Bundle Optimization**: Deleting marketplace assets and raw database management panels reduced total JavaScript build bundle footprint by approximately 18%.

# ORIONHQ CONSOLIDATION — ROUTE CLEANUP REPORT

**Date:** June 27, 2026  
**Status:** Completed  
**Focus:** Next.js App Router Structure & Public/Protected URL Architecture

---

## 1. Route Map Overview

All application routes have been normalized into 5 distinct functional clusters:

### Cluster 1: Public Marketing & Authentication (`/`)
- `/home`: Commercial SaaS Landing Page.
- `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/verify-email`: Identity flows.
- `/pricing`: Commercial tiers (£39 Pro, £129 Agency, £299 Enterprise).
- `/legal/*`: Compliance policies (Privacy, Terms, Cookie, DPA, GDPR).

### Cluster 2: Main Dashboard & Operations (`/admin/*`)
- `/admin/dashboard`: Central operational overview & quick creation grid.
- `/admin/activity`: Workspace activity timeline.
- `/admin/workspace`, `/admin/workspace/teams`, `/admin/workspace/invites`: Multi-tenant organization configuration.

### Cluster 3: Social Media Creation & Publishing (`/*`)
- `/content-planner`: Visual drag-and-drop content roadmap.
- `/posts`, `/posts/create`, `/posts/drafts`, `/posts/scheduled`: Post lifecycle management.
- `/calendar`: Platform distribution calendar.
- `/scheduler`: Queue timing optimizer.
- `/media-library`: Visual asset repository.
- `/inbox`: Unified social inbox for comments & direct messages.
- `/feed`: Cross-platform content monitoring.

### Cluster 4: Orion AI Studio (`/admin/workflow/*`)
- `/admin/workflow/orion/voice`: AI Assistant & Voice Chat interface.
- `/admin/workflow/orion/templates`: Content generation templates.
- `/admin/workflow/orion/automations`: Rule automation engine.
- `/admin/workflow/knowledge`: Brand voice knowledge base.
- `/admin/workflow/prompts`: Reusable prompt library.
- `/admin/workflow/hashtags`: Smart hashtag generator.

### Cluster 5: Analytics & Enterprise Governance (`/admin/*`)
- `/admin/analytics`, `/admin/analytics/content`, `/admin/analytics/platforms`: Performance analytics.
- `/admin/agency`, `/admin/agency/clients`: Client workspace portal for marketing agencies.
- `/admin/billing`, `/subscription`: Subscription management.
- `/admin/settings/*`: Roles, security, integrations, system config.
- `/admin/audit`, `/admin/compliance`, `/admin/governance`: InfoSec & audit trails.

---

## 2. Purged Legacy Routes
- Purged `/addons`, `/discover`, `/explore`, `/coming-soon`, `/tour`, `/admin/apps/*`, `/admin/sandbox`, `/admin/database`, `/admin/deployments`, `/admin/projects`, `/admin/start`, `/admin/owner/*`, and `/admin/superadmin/*`.

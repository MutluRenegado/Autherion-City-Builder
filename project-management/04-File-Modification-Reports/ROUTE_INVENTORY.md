---
## Document Metadata
* **Purpose:** URL route mapping and path types
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** INDEX.md
* **Related documents:** PAGE_INVENTORY.md
* **Last updated:** 2026-06-26
---

# Route Inventory

## Application Route Map

| Path / Route | Route Type | Associated Page | Auth Gated? | Notes |
| --- | --- | --- | --- | --- |
| `/addons` | Public Page | `src/app/addons/page.tsx` | No | Layout: Default |
| `/admin/activity` | Admin Panel | `src/app/admin/activity/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/agency/campaigns` | Admin Panel | `src/app/admin/agency/campaigns/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/agency/clients` | Admin Panel | `src/app/admin/agency/clients/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/agency` | Admin Panel | `src/app/admin/agency/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/agency/teams` | Admin Panel | `src/app/admin/agency/teams/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/analytics/campaigns` | Admin Panel | `src/app/admin/analytics/campaigns/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/analytics/content` | Admin Panel | `src/app/admin/analytics/content/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/analytics` | Admin Panel | `src/app/admin/analytics/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/analytics/platforms` | Admin Panel | `src/app/admin/analytics/platforms/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/analytics/reports` | Admin Panel | `src/app/admin/analytics/reports/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apis` | Admin Panel | `src/app/admin/apis/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apps/domains` | Admin Panel | `src/app/admin/apps/domains/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apps/list` | Admin Panel | `src/app/admin/apps/list/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apps/monitoring` | Admin Panel | `src/app/admin/apps/monitoring/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apps/revenue` | Admin Panel | `src/app/admin/apps/revenue/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/apps/users` | Admin Panel | `src/app/admin/apps/users/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/audit/investigation` | Admin Panel | `src/app/admin/audit/investigation/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/audit` | Admin Panel | `src/app/admin/audit/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/billing` | Admin Panel | `src/app/admin/billing/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/business-platform-center` | Admin Panel | `src/app/admin/business-platform-center/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/compliance` | Admin Panel | `src/app/admin/compliance/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/dashboard` | Admin Panel | `src/app/admin/dashboard/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/dashboard/tasks` | Admin Panel | `src/app/admin/dashboard/tasks/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/database` | Admin Panel | `src/app/admin/database/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/deployments` | Admin Panel | `src/app/admin/deployments/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/compliance-builder` | Admin Panel | `src/app/admin/enterprise/compliance-builder/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/compliance` | Admin Panel | `src/app/admin/enterprise/compliance/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/departments` | Admin Panel | `src/app/admin/enterprise/departments/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/governance` | Admin Panel | `src/app/admin/enterprise/governance/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise` | Admin Panel | `src/app/admin/enterprise/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/risk` | Admin Panel | `src/app/admin/enterprise/risk/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/enterprise/teams` | Admin Panel | `src/app/admin/enterprise/teams/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/governance/dashboard` | Admin Panel | `src/app/admin/governance/dashboard/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/menu` | Admin Panel | `src/app/admin/menu/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/modes` | Admin Panel | `src/app/admin/modes/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin` | Admin Panel | `src/app/admin/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/platform-health` | Admin Panel | `src/app/admin/platform-health/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/preferences/notifications` | Admin Panel | `src/app/admin/preferences/notifications/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/preferences/profile` | Admin Panel | `src/app/admin/preferences/profile/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/pricing` | Admin Panel | `src/app/admin/pricing/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/projects` | Admin Panel | `src/app/admin/projects/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/sandbox` | Admin Panel | `src/app/admin/sandbox/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/addons` | Admin Panel | `src/app/admin/settings/addons/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/compliance` | Admin Panel | `src/app/admin/settings/compliance/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/integrations` | Admin Panel | `src/app/admin/settings/integrations/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/roles` | Admin Panel | `src/app/admin/settings/roles/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/security` | Admin Panel | `src/app/admin/settings/security/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/system` | Admin Panel | `src/app/admin/settings/system/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/tiers` | Admin Panel | `src/app/admin/settings/tiers/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/users` | Admin Panel | `src/app/admin/settings/users/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/settings/widgets` | Admin Panel | `src/app/admin/settings/widgets/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/start-working` | Admin Panel | `src/app/admin/start-working/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/start/create` | Admin Panel | `src/app/admin/start/create/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/start/create/workspace/[type]` | Admin Panel | `src/app/admin/start/create/workspace/[type]/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/superadmin/menu` | Admin Panel | `src/app/admin/superadmin/menu/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/agents` | Workflow Screen | `src/app/admin/workflow/agents/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/archive` | Workflow Screen | `src/app/admin/workflow/archive/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/article/[id]` | Workflow Screen | `src/app/admin/workflow/article/[id]/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/article/new` | Workflow Screen | `src/app/admin/workflow/article/new/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/article` | Workflow Screen | `src/app/admin/workflow/article/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/bulk-publishing` | Workflow Screen | `src/app/admin/workflow/bulk-publishing/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/campaigns/new` | Workflow Screen | `src/app/admin/workflow/campaigns/new/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/campaigns` | Workflow Screen | `src/app/admin/workflow/campaigns/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/content` | Workflow Screen | `src/app/admin/workflow/content/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/drafts` | Workflow Screen | `src/app/admin/workflow/drafts/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/hashtags` | Workflow Screen | `src/app/admin/workflow/hashtags/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/integrations` | Workflow Screen | `src/app/admin/workflow/integrations/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/knowledge` | Workflow Screen | `src/app/admin/workflow/knowledge/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/links` | Workflow Screen | `src/app/admin/workflow/links/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/media` | Workflow Screen | `src/app/admin/workflow/media/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/orion/automations` | Workflow Screen | `src/app/admin/workflow/orion/automations/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/orion/templates` | Workflow Screen | `src/app/admin/workflow/orion/templates/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/orion/voice` | Workflow Screen | `src/app/admin/workflow/orion/voice/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/platform` | Workflow Screen | `src/app/admin/workflow/platform/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/prompts` | Workflow Screen | `src/app/admin/workflow/prompts/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/publishing` | Workflow Screen | `src/app/admin/workflow/publishing/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/queue` | Workflow Screen | `src/app/admin/workflow/queue/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/review` | Workflow Screen | `src/app/admin/workflow/review/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/role` | Workflow Screen | `src/app/admin/workflow/role/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/scheduled` | Workflow Screen | `src/app/admin/workflow/scheduled/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/statistics` | Workflow Screen | `src/app/admin/workflow/statistics/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/team` | Workflow Screen | `src/app/admin/workflow/team/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/timing` | Workflow Screen | `src/app/admin/workflow/timing/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workflow/widgets` | Workflow Screen | `src/app/admin/workflow/widgets/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/@modal/(.)workspace/workspace/[workspaceId]` | Admin Panel | `src/app/admin/workspace/@modal/(.)workspace/workspace/[workspaceId]/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/[workspaceId]` | Admin Panel | `src/app/admin/workspace/[workspaceId]/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/activity` | Admin Panel | `src/app/admin/workspace/activity/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/home` | Admin Panel | `src/app/admin/workspace/home/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/invites` | Admin Panel | `src/app/admin/workspace/invites/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace` | Admin Panel | `src/app/admin/workspace/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/teams` | Admin Panel | `src/app/admin/workspace/teams/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/admin/workspace/template` | Admin Panel | `src/app/admin/workspace/template/page.tsx` | **Yes (Firebase)** | Layout: AdminShell |
| `/analytics/overview` | Public Page | `src/app/analytics/overview/page.tsx` | No | Layout: Default |
| `/billing/cancel` | Public Page | `src/app/billing/cancel/page.tsx` | No | Layout: Default |
| `/billing` | Public Page | `src/app/billing/page.tsx` | No | Layout: Default |
| `/billing/success` | Public Page | `src/app/billing/success/page.tsx` | No | Layout: Default |
| `/calendar` | Public Page | `src/app/calendar/page.tsx` | No | Layout: Default |
| `/coming-soon` | Public Page | `src/app/coming-soon/page.tsx` | No | Layout: Default |
| `/contact` | Public Page | `src/app/contact/page.tsx` | No | Layout: Default |
| `/content-planner` | Public Page | `src/app/content-planner/page.tsx` | No | Layout: Default |
| `/cookie-policy` | Public Page | `src/app/cookie-policy/page.tsx` | No | Layout: Default |
| `/dashboard` | Public Page | `src/app/dashboard/page.tsx` | No | Layout: Default |
| `/data-processing-agreement` | Public Page | `src/app/data-processing-agreement/page.tsx` | No | Layout: Default |
| `/disclaimer` | Public Page | `src/app/disclaimer/page.tsx` | No | Layout: Default |
| `/discover` | Public Page | `src/app/discover/page.tsx` | No | Layout: Default |
| `/explore` | Public Page | `src/app/explore/page.tsx` | No | Layout: Default |
| `/feed` | Public Page | `src/app/feed/page.tsx` | No | Layout: Default |
| `/forgot-password` | Public Page | `src/app/forgot-password/page.tsx` | No | Layout: Default |
| `/gdpr-request` | Public Page | `src/app/gdpr-request/page.tsx` | No | Layout: Default |
| `/home` | Public Page | `src/app/home/page.tsx` | No | Layout: Default |
| `/legal/cookie-policy` | Public Page | `src/app/legal/cookie-policy/page.tsx` | No | Layout: Default |
| `/legal/data-deletion` | Public Page | `src/app/legal/data-deletion/page.tsx` | No | Layout: Default |
| `/legal/disclaimer` | Public Page | `src/app/legal/disclaimer/page.tsx` | No | Layout: Default |
| `/legal/dpa` | Public Page | `src/app/legal/dpa/page.tsx` | No | Layout: Default |
| `/legal/gdpr` | Public Page | `src/app/legal/gdpr/page.tsx` | No | Layout: Default |
| `/legal/privacy-policy` | Public Page | `src/app/legal/privacy-policy/page.tsx` | No | Layout: Default |
| `/legal/security` | Public Page | `src/app/legal/security/page.tsx` | No | Layout: Default |
| `/legal/subprocessors` | Public Page | `src/app/legal/subprocessors/page.tsx` | No | Layout: Default |
| `/legal/terms-of-service` | Public Page | `src/app/legal/terms-of-service/page.tsx` | No | Layout: Default |
| `/login` | Public Page | `src/app/login/page.tsx` | No | Layout: Default |
| `/media-library` | Public Page | `src/app/media-library/page.tsx` | No | Layout: Default |
| `/onboarding` | Public Page | `src/app/onboarding/page.tsx` | No | Layout: Default |
| `/` | Public Page | `src/app/page.tsx` | No | Layout: Default |
| `/posts/create` | Public Page | `src/app/posts/create/page.tsx` | No | Layout: Default |
| `/posts/drafts` | Public Page | `src/app/posts/drafts/page.tsx` | No | Layout: Default |
| `/posts` | Public Page | `src/app/posts/page.tsx` | No | Layout: Default |
| `/posts/scheduled` | Public Page | `src/app/posts/scheduled/page.tsx` | No | Layout: Default |
| `/pricing` | Public Page | `src/app/pricing/page.tsx` | No | Layout: Default |
| `/privacy-policy` | Public Page | `src/app/privacy-policy/page.tsx` | No | Layout: Default |
| `/profile` | Public Page | `src/app/profile/page.tsx` | No | Layout: Default |
| `/profile/settings` | Public Page | `src/app/profile/settings/page.tsx` | No | Layout: Default |
| `/reset-password` | Public Page | `src/app/reset-password/page.tsx` | No | Layout: Default |
| `/scheduler` | Public Page | `src/app/scheduler/page.tsx` | No | Layout: Default |
| `/search` | Public Page | `src/app/search/page.tsx` | No | Layout: Default |
| `/signup` | Public Page | `src/app/signup/page.tsx` | No | Layout: Default |
| `/subscription` | Public Page | `src/app/subscription/page.tsx` | No | Layout: Default |
| `/terms-of-service` | Public Page | `src/app/terms-of-service/page.tsx` | No | Layout: Default |
| `/tour` | Public Page | `src/app/tour/page.tsx` | No | Layout: Default |
| `/verify-email` | Public Page | `src/app/verify-email/page.tsx` | No | Layout: Default |

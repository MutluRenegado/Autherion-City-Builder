---
## Document Metadata
* **Purpose:** Comprehensive registry of all frontend routes and APIs
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** ROUTE_INVENTORY.md
* **Related documents:** ROUTE_MAP.md
* **Last updated:** 2026-06-26
---

# Complete Route Map

## URL Router Registry

### Frontend Pages

| URL Path | File Path | Authentication | Layout Type |
| --- | --- | --- | --- |
| `/addons` | `src/app/addons/page.tsx` | Public | Default |
| `/admin/activity` | `src/app/admin/activity/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/agency/campaigns` | `src/app/admin/agency/campaigns/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/agency/clients` | `src/app/admin/agency/clients/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/agency` | `src/app/admin/agency/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/agency/teams` | `src/app/admin/agency/teams/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/analytics/campaigns` | `src/app/admin/analytics/campaigns/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/analytics/content` | `src/app/admin/analytics/content/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/analytics` | `src/app/admin/analytics/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/analytics/platforms` | `src/app/admin/analytics/platforms/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/analytics/reports` | `src/app/admin/analytics/reports/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apis` | `src/app/admin/apis/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apps/domains` | `src/app/admin/apps/domains/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apps/list` | `src/app/admin/apps/list/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apps/monitoring` | `src/app/admin/apps/monitoring/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apps/revenue` | `src/app/admin/apps/revenue/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/apps/users` | `src/app/admin/apps/users/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/audit/investigation` | `src/app/admin/audit/investigation/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/audit` | `src/app/admin/audit/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/billing` | `src/app/admin/billing/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/business-platform-center` | `src/app/admin/business-platform-center/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/compliance` | `src/app/admin/compliance/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/dashboard` | `src/app/admin/dashboard/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/dashboard/tasks` | `src/app/admin/dashboard/tasks/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/database` | `src/app/admin/database/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/deployments` | `src/app/admin/deployments/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/compliance-builder` | `src/app/admin/enterprise/compliance-builder/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/compliance` | `src/app/admin/enterprise/compliance/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/departments` | `src/app/admin/enterprise/departments/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/governance` | `src/app/admin/enterprise/governance/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise` | `src/app/admin/enterprise/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/risk` | `src/app/admin/enterprise/risk/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/enterprise/teams` | `src/app/admin/enterprise/teams/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/governance/dashboard` | `src/app/admin/governance/dashboard/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/menu` | `src/app/admin/menu/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/modes` | `src/app/admin/modes/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin` | `src/app/admin/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/platform-health` | `src/app/admin/platform-health/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/preferences/notifications` | `src/app/admin/preferences/notifications/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/preferences/profile` | `src/app/admin/preferences/profile/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/pricing` | `src/app/admin/pricing/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/projects` | `src/app/admin/projects/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/sandbox` | `src/app/admin/sandbox/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/addons` | `src/app/admin/settings/addons/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/compliance` | `src/app/admin/settings/compliance/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/integrations` | `src/app/admin/settings/integrations/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/roles` | `src/app/admin/settings/roles/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/security` | `src/app/admin/settings/security/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/system` | `src/app/admin/settings/system/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/tiers` | `src/app/admin/settings/tiers/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/users` | `src/app/admin/settings/users/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/settings/widgets` | `src/app/admin/settings/widgets/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/start-working` | `src/app/admin/start-working/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/start/create` | `src/app/admin/start/create/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/start/create/workspace/[type]` | `src/app/admin/start/create/workspace/[type]/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/superadmin/menu` | `src/app/admin/superadmin/menu/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/agents` | `src/app/admin/workflow/agents/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/archive` | `src/app/admin/workflow/archive/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/article/[id]` | `src/app/admin/workflow/article/[id]/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/article/new` | `src/app/admin/workflow/article/new/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/article` | `src/app/admin/workflow/article/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/bulk-publishing` | `src/app/admin/workflow/bulk-publishing/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/campaigns/new` | `src/app/admin/workflow/campaigns/new/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/campaigns` | `src/app/admin/workflow/campaigns/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/content` | `src/app/admin/workflow/content/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/drafts` | `src/app/admin/workflow/drafts/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/hashtags` | `src/app/admin/workflow/hashtags/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/integrations` | `src/app/admin/workflow/integrations/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/knowledge` | `src/app/admin/workflow/knowledge/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/links` | `src/app/admin/workflow/links/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/media` | `src/app/admin/workflow/media/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/orion/automations` | `src/app/admin/workflow/orion/automations/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/orion/templates` | `src/app/admin/workflow/orion/templates/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/orion/voice` | `src/app/admin/workflow/orion/voice/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/platform` | `src/app/admin/workflow/platform/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/prompts` | `src/app/admin/workflow/prompts/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/publishing` | `src/app/admin/workflow/publishing/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/queue` | `src/app/admin/workflow/queue/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/review` | `src/app/admin/workflow/review/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/role` | `src/app/admin/workflow/role/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/scheduled` | `src/app/admin/workflow/scheduled/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/statistics` | `src/app/admin/workflow/statistics/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/team` | `src/app/admin/workflow/team/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/timing` | `src/app/admin/workflow/timing/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workflow/widgets` | `src/app/admin/workflow/widgets/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/@modal/(.)workspace/workspace/[workspaceId]` | `src/app/admin/workspace/@modal/(.)workspace/workspace/[workspaceId]/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/[workspaceId]` | `src/app/admin/workspace/[workspaceId]/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/activity` | `src/app/admin/workspace/activity/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/home` | `src/app/admin/workspace/home/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/invites` | `src/app/admin/workspace/invites/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace` | `src/app/admin/workspace/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/teams` | `src/app/admin/workspace/teams/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/admin/workspace/template` | `src/app/admin/workspace/template/page.tsx` | Protected (Firebase Auth) | AdminShell |
| `/analytics/overview` | `src/app/analytics/overview/page.tsx` | Public | Default |
| `/billing/cancel` | `src/app/billing/cancel/page.tsx` | Public | Default |
| `/billing` | `src/app/billing/page.tsx` | Public | Default |
| `/billing/success` | `src/app/billing/success/page.tsx` | Public | Default |
| `/calendar` | `src/app/calendar/page.tsx` | Public | Default |
| `/coming-soon` | `src/app/coming-soon/page.tsx` | Public | Default |
| `/contact` | `src/app/contact/page.tsx` | Public | Default |
| `/content-planner` | `src/app/content-planner/page.tsx` | Public | Default |
| `/cookie-policy` | `src/app/cookie-policy/page.tsx` | Public | Default |
| `/dashboard` | `src/app/dashboard/page.tsx` | Public | Default |
| `/data-processing-agreement` | `src/app/data-processing-agreement/page.tsx` | Public | Default |
| `/disclaimer` | `src/app/disclaimer/page.tsx` | Public | Default |
| `/discover` | `src/app/discover/page.tsx` | Public | Default |
| `/explore` | `src/app/explore/page.tsx` | Public | Default |
| `/feed` | `src/app/feed/page.tsx` | Public | Default |
| `/forgot-password` | `src/app/forgot-password/page.tsx` | Public | Default |
| `/gdpr-request` | `src/app/gdpr-request/page.tsx` | Public | Default |
| `/home` | `src/app/home/page.tsx` | Public | Default |
| `/legal/cookie-policy` | `src/app/legal/cookie-policy/page.tsx` | Public | Default |
| `/legal/data-deletion` | `src/app/legal/data-deletion/page.tsx` | Public | Default |
| `/legal/disclaimer` | `src/app/legal/disclaimer/page.tsx` | Public | Default |
| `/legal/dpa` | `src/app/legal/dpa/page.tsx` | Public | Default |
| `/legal/gdpr` | `src/app/legal/gdpr/page.tsx` | Public | Default |
| `/legal/privacy-policy` | `src/app/legal/privacy-policy/page.tsx` | Public | Default |
| `/legal/security` | `src/app/legal/security/page.tsx` | Public | Default |
| `/legal/subprocessors` | `src/app/legal/subprocessors/page.tsx` | Public | Default |
| `/legal/terms-of-service` | `src/app/legal/terms-of-service/page.tsx` | Public | Default |
| `/login` | `src/app/login/page.tsx` | Public | Default |
| `/media-library` | `src/app/media-library/page.tsx` | Public | Default |
| `/onboarding` | `src/app/onboarding/page.tsx` | Public | Default |
| `/` | `src/app/page.tsx` | Public | Default |
| `/posts/create` | `src/app/posts/create/page.tsx` | Public | Default |
| `/posts/drafts` | `src/app/posts/drafts/page.tsx` | Public | Default |
| `/posts` | `src/app/posts/page.tsx` | Public | Default |
| `/posts/scheduled` | `src/app/posts/scheduled/page.tsx` | Public | Default |
| `/pricing` | `src/app/pricing/page.tsx` | Public | Default |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | Public | Default |
| `/profile` | `src/app/profile/page.tsx` | Public | Default |
| `/profile/settings` | `src/app/profile/settings/page.tsx` | Public | Default |
| `/reset-password` | `src/app/reset-password/page.tsx` | Public | Default |
| `/scheduler` | `src/app/scheduler/page.tsx` | Public | Default |
| `/search` | `src/app/search/page.tsx` | Public | Default |
| `/signup` | `src/app/signup/page.tsx` | Public | Default |
| `/subscription` | `src/app/subscription/page.tsx` | Public | Default |
| `/terms-of-service` | `src/app/terms-of-service/page.tsx` | Public | Default |
| `/tour` | `src/app/tour/page.tsx` | Public | Default |
| `/verify-email` | `src/app/verify-email/page.tsx` | Public | Default |

### Backend APIs

| Endpoint Path | File Path | Middlewares Gated |
| --- | --- | --- |
| `/api/agency/clients/create` | `src/app/api/agency/clients/create/route.ts` | Auth, Rate Limiting |
| `/api/ai/agents` | `src/app/api/ai/agents/route.ts` | Auth, Rate Limiting |
| `/api/ai/knowledge/parse` | `src/app/api/ai/knowledge/parse/route.ts` | Auth, Rate Limiting |
| `/api/ai/knowledge` | `src/app/api/ai/knowledge/route.ts` | Auth, Rate Limiting |
| `/api/ai/split` | `src/app/api/ai/split/route.ts` | Auth, Rate Limiting |
| `/api/analytics/collect` | `src/app/api/analytics/collect/route.ts` | Auth, Rate Limiting |
| `/api/analytics/report` | `src/app/api/analytics/report/route.ts` | Auth, Rate Limiting |
| `/api/audit/investigation` | `src/app/api/audit/investigation/route.ts` | Auth, Rate Limiting |
| `/api/campaigns` | `src/app/api/campaigns/route.ts` | Auth, Rate Limiting |
| `/api/compliance/consent` | `src/app/api/compliance/consent/route.ts` | Auth, Rate Limiting |
| `/api/compliance/cookies` | `src/app/api/compliance/cookies/route.ts` | Auth, Rate Limiting |
| `/api/compliance/delete` | `src/app/api/compliance/delete/route.ts` | Auth, Rate Limiting |
| `/api/compliance/export` | `src/app/api/compliance/export/route.ts` | Auth, Rate Limiting |
| `/api/compliance/privacy-request` | `src/app/api/compliance/privacy-request/route.ts` | Auth, Rate Limiting |
| `/api/integrations/test` | `src/app/api/integrations/test/route.ts` | Auth, Rate Limiting |
| `/api/orion/analyze` | `src/app/api/orion/analyze/route.ts` | Auth, Rate Limiting |
| `/api/orion/distribute` | `src/app/api/orion/distribute/route.ts` | Auth, Rate Limiting |
| `/api/orion/publish/worker` | `src/app/api/orion/publish/worker/route.ts` | Auth, Rate Limiting |
| `/api/posts/create` | `src/app/api/posts/create/route.ts` | Auth, Rate Limiting |
| `/api/security/analytics` | `src/app/api/security/analytics/route.ts` | Auth, Rate Limiting |
| `/api/security/api-keys/create` | `src/app/api/security/api-keys/create/route.ts` | Auth, Rate Limiting |
| `/api/security/api-keys/revoke` | `src/app/api/security/api-keys/revoke/route.ts` | Auth, Rate Limiting |
| `/api/security/api-keys/rotate` | `src/app/api/security/api-keys/rotate/route.ts` | Auth, Rate Limiting |
| `/api/security/api-keys` | `src/app/api/security/api-keys/route.ts` | Auth, Rate Limiting |
| `/api/security/compliance` | `src/app/api/security/compliance/route.ts` | Auth, Rate Limiting |
| `/api/security/cost/toggle-switch` | `src/app/api/security/cost/toggle-switch/route.ts` | Auth, Rate Limiting |
| `/api/security/risk` | `src/app/api/security/risk/route.ts` | Auth, Rate Limiting |
| `/api/security/verify-recaptcha` | `src/app/api/security/verify-recaptcha/route.ts` | Auth, Rate Limiting |
| `/api/stripe/checkout` | `src/app/api/stripe/checkout/route.ts` | Auth, Rate Limiting |
| `/api/stripe/portal` | `src/app/api/stripe/portal/route.ts` | Auth, Rate Limiting |
| `/api/stripe/webhook` | `src/app/api/stripe/webhook/route.ts` | Stripe Signature Signature |
| `/api/teams/invites/accept` | `src/app/api/teams/invites/accept/route.ts` | Auth, Rate Limiting |
| `/api/teams/invites/create` | `src/app/api/teams/invites/create/route.ts` | Auth, Rate Limiting |
| `/api/teams/invites/decline` | `src/app/api/teams/invites/decline/route.ts` | Auth, Rate Limiting |
| `/api/teams/invites/list-mine` | `src/app/api/teams/invites/list-mine/route.ts` | Auth, Rate Limiting |
| `/api/workflows/integrations` | `src/app/api/workflows/integrations/route.ts` | Auth, Rate Limiting |
| `/api/workflows/prompts` | `src/app/api/workflows/prompts/route.ts` | Auth, Rate Limiting |
| `/api/workflows/roles` | `src/app/api/workflows/roles/route.ts` | Auth, Rate Limiting |
| `/api/workflows/teams` | `src/app/api/workflows/teams/route.ts` | Auth, Rate Limiting |
| `/api/workflows/widgets` | `src/app/api/workflows/widgets/route.ts` | Auth, Rate Limiting |
| `/api/workspace/bootstrap` | `src/app/api/workspace/bootstrap/route.ts` | Auth, Rate Limiting |
| `/api/workspace/create-team` | `src/app/api/workspace/create-team/route.ts` | Auth, Rate Limiting |
| `/api/workspace/create` | `src/app/api/workspace/create/route.ts` | Auth, Rate Limiting |

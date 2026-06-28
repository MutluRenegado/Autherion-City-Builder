---
## Document Metadata
* **Purpose:** Registry of backend API route files
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** INDEX.md
* **Related documents:** API_CATALOG.md
* **Last updated:** 2026-06-26
---

# API Endpoint Inventory

## API Registry

| API Route | File Location | Purpose | Method Handler | Rate Limiting | Status |
| --- | --- | --- | --- | --- | --- |
| `/api/agency/clients/create` | [`src/app/api/agency/clients/create/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/agency/clients/create/route.ts) | API endpoint for /api/agency/clients/create | POST | Standard (100 req/hr) | Active |
| `/api/ai/agents` | [`src/app/api/ai/agents/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/ai/agents/route.ts) | API endpoint for /api/ai/agents | POST | Standard (100 req/hr) | Active |
| `/api/ai/knowledge/parse` | [`src/app/api/ai/knowledge/parse/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/ai/knowledge/parse/route.ts) | API endpoint for /api/ai/knowledge/parse | POST | Standard (100 req/hr) | Active |
| `/api/ai/knowledge` | [`src/app/api/ai/knowledge/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/ai/knowledge/route.ts) | API endpoint for /api/ai/knowledge | POST | Standard (100 req/hr) | Active |
| `/api/ai/split` | [`src/app/api/ai/split/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/ai/split/route.ts) | API endpoint for /api/ai/split | POST | Standard (100 req/hr) | Active |
| `/api/analytics/collect` | [`src/app/api/analytics/collect/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/analytics/collect/route.ts) | API endpoint for /api/analytics/collect | POST | Standard (100 req/hr) | Active |
| `/api/analytics/report` | [`src/app/api/analytics/report/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/analytics/report/route.ts) | API endpoint for /api/analytics/report | POST | Standard (100 req/hr) | Active |
| `/api/audit/investigation` | [`src/app/api/audit/investigation/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/audit/investigation/route.ts) | API endpoint for /api/audit/investigation | POST | Standard (100 req/hr) | Active |
| `/api/campaigns` | [`src/app/api/campaigns/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/campaigns/route.ts) | API endpoint for /api/campaigns | POST | Standard (100 req/hr) | Active |
| `/api/compliance/consent` | [`src/app/api/compliance/consent/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/compliance/consent/route.ts) | API endpoint for /api/compliance/consent | POST | Standard (100 req/hr) | Active |
| `/api/compliance/cookies` | [`src/app/api/compliance/cookies/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/compliance/cookies/route.ts) | API endpoint for /api/compliance/cookies | POST | Standard (100 req/hr) | Active |
| `/api/compliance/delete` | [`src/app/api/compliance/delete/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/compliance/delete/route.ts) | API endpoint for /api/compliance/delete | POST | Standard (100 req/hr) | Active |
| `/api/compliance/export` | [`src/app/api/compliance/export/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/compliance/export/route.ts) | API endpoint for /api/compliance/export | POST | Standard (100 req/hr) | Active |
| `/api/compliance/privacy-request` | [`src/app/api/compliance/privacy-request/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/compliance/privacy-request/route.ts) | API endpoint for /api/compliance/privacy-request | POST | Standard (100 req/hr) | Active |
| `/api/integrations/test` | [`src/app/api/integrations/test/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/integrations/test/route.ts) | API endpoint for /api/integrations/test | POST | Standard (100 req/hr) | Active |
| `/api/orion/analyze` | [`src/app/api/orion/analyze/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/orion/analyze/route.ts) | API endpoint for /api/orion/analyze | POST | Standard (100 req/hr) | Active |
| `/api/orion/distribute` | [`src/app/api/orion/distribute/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/orion/distribute/route.ts) | API endpoint for /api/orion/distribute | POST | Standard (100 req/hr) | Active |
| `/api/orion/publish/worker` | [`src/app/api/orion/publish/worker/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/orion/publish/worker/route.ts) | API endpoint for /api/orion/publish/worker | POST | Standard (100 req/hr) | Active |
| `/api/posts/create` | [`src/app/api/posts/create/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/posts/create/route.ts) | API endpoint for /api/posts/create | POST | Standard (100 req/hr) | Active |
| `/api/security/analytics` | [`src/app/api/security/analytics/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/analytics/route.ts) | API endpoint for /api/security/analytics | POST | Standard (100 req/hr) | Active |
| `/api/security/api-keys/create` | [`src/app/api/security/api-keys/create/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/api-keys/create/route.ts) | API endpoint for /api/security/api-keys/create | POST | Standard (100 req/hr) | Active |
| `/api/security/api-keys/revoke` | [`src/app/api/security/api-keys/revoke/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/api-keys/revoke/route.ts) | API endpoint for /api/security/api-keys/revoke | POST | Standard (100 req/hr) | Active |
| `/api/security/api-keys/rotate` | [`src/app/api/security/api-keys/rotate/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/api-keys/rotate/route.ts) | API endpoint for /api/security/api-keys/rotate | POST | Standard (100 req/hr) | Active |
| `/api/security/api-keys` | [`src/app/api/security/api-keys/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/api-keys/route.ts) | API endpoint for /api/security/api-keys | POST | Standard (100 req/hr) | Active |
| `/api/security/compliance` | [`src/app/api/security/compliance/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/compliance/route.ts) | API endpoint for /api/security/compliance | POST | Standard (100 req/hr) | Active |
| `/api/security/cost/toggle-switch` | [`src/app/api/security/cost/toggle-switch/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/cost/toggle-switch/route.ts) | API endpoint for /api/security/cost/toggle-switch | POST | Standard (100 req/hr) | Active |
| `/api/security/risk` | [`src/app/api/security/risk/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/risk/route.ts) | API endpoint for /api/security/risk | POST | Standard (100 req/hr) | Active |
| `/api/security/verify-recaptcha` | [`src/app/api/security/verify-recaptcha/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/security/verify-recaptcha/route.ts) | API endpoint for /api/security/verify-recaptcha | POST | Strict (Rate-limited, Fraud Gate) | Active |
| `/api/stripe/checkout` | [`src/app/api/stripe/checkout/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/stripe/checkout/route.ts) | API endpoint for /api/stripe/checkout | POST | Strict (Rate-limited, Fraud Gate) | Active |
| `/api/stripe/portal` | [`src/app/api/stripe/portal/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/stripe/portal/route.ts) | API endpoint for /api/stripe/portal | POST | Strict (Rate-limited, Fraud Gate) | Active |
| `/api/stripe/webhook` | [`src/app/api/stripe/webhook/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/stripe/webhook/route.ts) | API endpoint for /api/stripe/webhook | POST | Strict (Rate-limited, Fraud Gate) | Active |
| `/api/teams/invites/accept` | [`src/app/api/teams/invites/accept/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/teams/invites/accept/route.ts) | API endpoint for /api/teams/invites/accept | POST | Standard (100 req/hr) | Active |
| `/api/teams/invites/create` | [`src/app/api/teams/invites/create/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/teams/invites/create/route.ts) | API endpoint for /api/teams/invites/create | POST | Standard (100 req/hr) | Active |
| `/api/teams/invites/decline` | [`src/app/api/teams/invites/decline/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/teams/invites/decline/route.ts) | API endpoint for /api/teams/invites/decline | POST | Standard (100 req/hr) | Active |
| `/api/teams/invites/list-mine` | [`src/app/api/teams/invites/list-mine/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/teams/invites/list-mine/route.ts) | API endpoint for /api/teams/invites/list-mine | POST | Standard (100 req/hr) | Active |
| `/api/workflows/integrations` | [`src/app/api/workflows/integrations/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workflows/integrations/route.ts) | API endpoint for /api/workflows/integrations | POST | Standard (100 req/hr) | Active |
| `/api/workflows/prompts` | [`src/app/api/workflows/prompts/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workflows/prompts/route.ts) | API endpoint for /api/workflows/prompts | POST | Standard (100 req/hr) | Active |
| `/api/workflows/roles` | [`src/app/api/workflows/roles/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workflows/roles/route.ts) | API endpoint for /api/workflows/roles | POST | Standard (100 req/hr) | Active |
| `/api/workflows/teams` | [`src/app/api/workflows/teams/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workflows/teams/route.ts) | API endpoint for /api/workflows/teams | POST | Standard (100 req/hr) | Active |
| `/api/workflows/widgets` | [`src/app/api/workflows/widgets/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workflows/widgets/route.ts) | API endpoint for /api/workflows/widgets | POST | Standard (100 req/hr) | Active |
| `/api/workspace/bootstrap` | [`src/app/api/workspace/bootstrap/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workspace/bootstrap/route.ts) | API endpoint for /api/workspace/bootstrap | POST | Standard (100 req/hr) | Active |
| `/api/workspace/create-team` | [`src/app/api/workspace/create-team/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workspace/create-team/route.ts) | API endpoint for /api/workspace/create-team | POST | Standard (100 req/hr) | Active |
| `/api/workspace/create` | [`src/app/api/workspace/create/route.ts`](file:///d:/Rebuild Apps/OrionHQ-Renewed/src/app/api/workspace/create/route.ts) | API endpoint for /api/workspace/create | POST | Standard (100 req/hr) | Active |

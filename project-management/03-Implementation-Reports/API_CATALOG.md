---
## Document Metadata
* **Purpose:** Specifications for backend api endpoints and security middleware
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** API_INVENTORY.md
* **Related documents:** ENDPOINTS.md
* **Last updated:** 2026-06-26
---

# API Catalog

## API Catalog & Endpoint Specs

### `/api/agency/clients/create`

* **File Location:** `src/app/api/agency/clients/create/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/ai/agents`

* **File Location:** `src/app/api/ai/agents/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/ai/knowledge/parse`

* **File Location:** `src/app/api/ai/knowledge/parse/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/ai/knowledge`

* **File Location:** `src/app/api/ai/knowledge/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/ai/split`

* **File Location:** `src/app/api/ai/split/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/analytics/collect`

* **File Location:** `src/app/api/analytics/collect/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/analytics/report`

* **File Location:** `src/app/api/analytics/report/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/audit/investigation`

* **File Location:** `src/app/api/audit/investigation/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/campaigns`

* **File Location:** `src/app/api/campaigns/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/compliance/consent`

* **File Location:** `src/app/api/compliance/consent/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/compliance/cookies`

* **File Location:** `src/app/api/compliance/cookies/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/compliance/delete`

* **File Location:** `src/app/api/compliance/delete/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/compliance/export`

* **File Location:** `src/app/api/compliance/export/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/compliance/privacy-request`

* **File Location:** `src/app/api/compliance/privacy-request/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/integrations/test`

* **File Location:** `src/app/api/integrations/test/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/orion/analyze`

* **File Location:** `src/app/api/orion/analyze/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/orion/distribute`

* **File Location:** `src/app/api/orion/distribute/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/orion/publish/worker`

* **File Location:** `src/app/api/orion/publish/worker/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/posts/create`

* **File Location:** `src/app/api/posts/create/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/analytics`

* **File Location:** `src/app/api/security/analytics/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/api-keys/create`

* **File Location:** `src/app/api/security/api-keys/create/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/api-keys/revoke`

* **File Location:** `src/app/api/security/api-keys/revoke/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/api-keys/rotate`

* **File Location:** `src/app/api/security/api-keys/rotate/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/api-keys`

* **File Location:** `src/app/api/security/api-keys/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/compliance`

* **File Location:** `src/app/api/security/compliance/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/cost/toggle-switch`

* **File Location:** `src/app/api/security/cost/toggle-switch/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/risk`

* **File Location:** `src/app/api/security/risk/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/security/verify-recaptcha`

* **File Location:** `src/app/api/security/verify-recaptcha/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/stripe/checkout`

* **File Location:** `src/app/api/stripe/checkout/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/stripe/portal`

* **File Location:** `src/app/api/stripe/portal/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/stripe/webhook`

* **File Location:** `src/app/api/stripe/webhook/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/teams/invites/accept`

* **File Location:** `src/app/api/teams/invites/accept/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/teams/invites/create`

* **File Location:** `src/app/api/teams/invites/create/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/teams/invites/decline`

* **File Location:** `src/app/api/teams/invites/decline/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/teams/invites/list-mine`

* **File Location:** `src/app/api/teams/invites/list-mine/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workflows/integrations`

* **File Location:** `src/app/api/workflows/integrations/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workflows/prompts`

* **File Location:** `src/app/api/workflows/prompts/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workflows/roles`

* **File Location:** `src/app/api/workflows/roles/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workflows/teams`

* **File Location:** `src/app/api/workflows/teams/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workflows/widgets`

* **File Location:** `src/app/api/workflows/widgets/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workspace/bootstrap`

* **File Location:** `src/app/api/workspace/bootstrap/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workspace/create-team`

* **File Location:** `src/app/api/workspace/create-team/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---

### `/api/workspace/create`

* **File Location:** `src/app/api/workspace/create/route.ts`
* **HTTP Method:** POST
* **Authentication Required:** Yes (Firebase JWT Session Token)
* **Middleware Filters:** Rate limiting, Input sanitizer, CSRF check
* **Default Error Codes:** 400 (Bad Parameter), 401 (Unauthorized), 429 (Rate Limited), 500 (Server Error)

---


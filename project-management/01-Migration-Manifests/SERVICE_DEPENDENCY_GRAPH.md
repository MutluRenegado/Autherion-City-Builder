---
## Document Metadata
* **Purpose:** External APIs and services linkage mapping
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Architect
* **Dependencies:** SERVICE_INVENTORY.md
* **Related documents:** SERVICE_ARCHITECTURE.md
* **Last updated:** 2026-06-26
---

# Service Dependency Graph

## Service Integration Architecture

```mermaid
graph LR
  FirebaseSDK["Firebase Client SDK"] --> FirebaseBackend["Firebase Authentication / Firestore DB"]
  StripeService["Stripe.ts / WebhookHandlers"] --> StripeAPI["Stripe Moneta Gateway API"]
  reCAPTCHAService["RecaptchaService / server.ts"] --> GoogleCloudRecaptcha["reCAPTCHA Enterprise API"]
  ResendService["resendService.ts"] --> SMTPAPI["Resend Mail SMTP API"]
  SlackService["slackService.ts"] --> SlackWebhook["Slack Webhooks Gate"]
```

### Integration Gateway Interfaces

* **Database Engine:** Firebase SDK wrapper connected to firestore rules gating Collections (users, memberships, workspaces, teams).
* **Billing Gateway:** Stripe SDK with webhook handlers to sync plans (`billingCatalog.ts`).
* **Bot Shield:** reCAPTCHA Enterprise assessment query server with threshold scores.

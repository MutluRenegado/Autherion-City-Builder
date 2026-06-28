# ORIONHQ — FEATURE DEPENDENCY MAP

**Date:** June 27, 2026  
**Status:** Subsystem Interdependence Specification  

---

## 1. Subsystem Interdependence Matrix

```text
               [Firebase Auth & RBAC]
                          │
                          ▼
             [Workspace Multi-Tenancy]
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
[Publishing Engine] [Orion AI Engine] [Analytics Engine]
        │                 │                 │
        ▼                 ▼                 ▼
[Social Accounts]   [Knowledge Base]  [Firestore Metrics]
        │                 │                 │
        └─────────────────┼─────────────────┘
                          ▼
               [Stripe Billing & Tier Caps]
```

---

## 2. Shared Services & API Endpoints

- **`WorkspaceContext.tsx`**: Injects active `workspaceId` across all publishing, AI generation, and analytics API calls.
- **`aiClient.ts`**: Provides fallback AI routing for all AI Studio components (`OpenAI -> Gemini -> DeepSeek`).
- **`firestore.rules`**: Protects `posts`, `workspaces`, `teams`, and `subscriptions` collections across all client queries.

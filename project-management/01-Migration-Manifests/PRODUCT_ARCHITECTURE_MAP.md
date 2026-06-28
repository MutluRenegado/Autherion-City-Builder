# ORIONHQ — PRODUCT ARCHITECTURE MAP

**Date:** June 27, 2026  
**Status:** Architecture Tree Specification  

---

## 1. Product Module Tree

```text
OrionHQ Platform Architecture Map
│
├── Dashboard
│   ├── Overview (/admin/dashboard)
│   ├── Activity Timeline (/admin/activity)
│   └── Quick Creation Grid
│
├── Content & Publishing
│   ├── Content Planner (/content-planner)
│   ├── Post Composer (/posts/create)
│   ├── Drafts Manager (/posts/drafts)
│   ├── Scheduled Queue (/posts/scheduled)
│   ├── Publishing Calendar (/calendar)
│   ├── Queue Scheduler (/scheduler)
│   └── Media Library (/media-library)
│
├── AI Studio
│   ├── Orion Voice Assistant (/admin/workflow/orion/voice)
│   ├── AI Content Templates (/admin/workflow/orion/templates)
│   ├── AI Workflows (/admin/workflow/orion/automations)
│   ├── Knowledge Base (/admin/workflow/knowledge)
│   ├── Prompt Library (/admin/workflow/prompts)
│   └── Hashtag Generator (/admin/workflow/hashtags)
│
├── Engagement & Collaboration
│   ├── Social Inbox (/inbox)
│   ├── Platform Feed (/feed)
│   ├── Approval Center (/admin/workflow/review)
│   └── Client Portal (/admin/agency)
│
├── Analytics & Intelligence
│   ├── Performance Overview (/admin/analytics)
│   ├── Content Reports (/admin/analytics/content)
│   └── Platform Analytics (/admin/analytics/platforms)
│
└── Settings & Enterprise Administration
    ├── Workspace Settings (/admin/workspace)
    ├── Team Directory (/admin/workspace/teams)
    ├── Roles & Permissions (/admin/settings/roles)
    ├── Integrations (/admin/settings/integrations)
    ├── Subscription & Billing (/admin/billing)
    ├── Security Center (/admin/settings/security)
    └── Audit Logs & Compliance (/admin/audit, /admin/compliance)
```

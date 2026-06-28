# ORIONHQ — MASTER IMPLEMENTATION BACKLOG

**Date:** June 27, 2026  
**Status:** Official Single Source of Truth for Design & Prototyping  
**Target Architecture:** Commercial Standalone Social Media Management SaaS

---

## 1. Master Backlog Items Inventory

| ID | Feature Name | Category | Priority | Target Preview Release | Status | Complexity | Est. Effort |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **ORION-0001** | TikTok Direct Video Upload API | Publishing | Critical | Launch | Ready | Medium | 3 Days |
| **ORION-0002** | Instagram Reels Auto-Publishing | Publishing | Critical | Launch | Ready | Medium | 3 Days |
| **ORION-0003** | Checkout Promo Code Input Field | Billing | Critical | Launch | Ready | Low | 1 Day |
| **ORION-0004** | Media & Inbox Actionable Empty States| UI/UX | Critical | Launch | Ready | Low | 1 Day |
| **ORION-0005** | White-Label PDF Analytics Exporter | Analytics | High | v1.1 | Planned | Medium | 4 Days |
| **ORION-0006** | Canva & Google Drive Direct Import | Media Library | High | v1.1 | Planned | Medium | 3 Days |
| **ORION-0007** | AI Competitor Benchmarking | AI Studio | High | v1.1 | Planned | High | 5 Days |
| **ORION-0008** | Evergreen Auto-Post Recycler Engine | Automations | Medium | v1.2 | Planned | Medium | 4 Days |
| **ORION-0009** | Machine Learning Optimal Post Timing| AI Studio | Medium | v1.2 | Planned | High | 5 Days |
| **ORION-0010** | Enterprise SAML 2.0 SSO (Okta) | Security | High | Enterprise | Planned | High | 6 Days |
| **ORION-0011** | SCIM User Provisioning Protocol | Security | Medium | Enterprise | Planned | High | 5 Days |
| **ORION-0012** | Autonomous Orion AI Pods Loop | AI Studio | Low | v2.0 / Vision| Planned | High | 10 Days |
| **ORION-0013** | Firestore Rules Helper Optimization | Tech Debt | Low | v1.1 | Ready | Low | 1 Day |

---

## 2. Item Specifications

### ORION-0001: TikTok Direct Video Upload API
- **Description**: Enable direct chunked video uploading and caption publishing via TikTok Open API endpoints.
- **Business & Customer Value**: Essential for short-form video creators and agency pods targeting Gen Z audiences.
- **Dependencies**: Social OAuth Engine (`linkedinApi.ts` pattern).

### ORION-0002: Instagram Reels Auto-Publishing
- **Description**: Automated Reels video rendering and scheduling via Meta Graph API container publishing.
- **Business & Customer Value**: Core requirement for visual brand marketing on Instagram.
- **Dependencies**: Meta Business API credentials.

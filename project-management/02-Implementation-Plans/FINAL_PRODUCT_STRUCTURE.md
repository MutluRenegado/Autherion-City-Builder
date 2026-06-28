# ORIONHQ CONSOLIDATION — FINAL PRODUCT STRUCTURE

**Date:** June 27, 2026  
**Status:** Completed  
**Architecture Specification:** Final Commercial Social Media Management SaaS Tree

---

## 1. Directory Tree Architecture

```text
OrionHQ SaaS Codebase Structure
│
├── .agents/                        # AI Assistant Workspace Rules & Customizations
├── docs/                           # Master Product Architecture & Consolidation Reports
│   └── consolidation/             # 11 Formal Engineering Consolidation Deliverables
│
├── functions/                      # Firebase Cloud Functions (Stripe Webhooks, Background Jobs)
│
├── public/                         # Static Branding Assets & Accessibility Icons
│
├── scripts/                        # Database Migration, Seeding, & CI Diagnostics
│
└── src/
    ├── app/                        # Next.js App Router Pages & API Endpoints
    │   ├── (auth)/                # Login, Signup, Password Reset
    │   ├── (public)/              # Commercial Landing Page, Pricing, Legal
    │   ├── admin/                 # Core Dashboard, Workspaces, AI Studio, Settings
    │   ├── api/                   # Serverless APIs (AI, Posts, Stripe, Teams)
    │   ├── calendar/              # Scheduling Calendar
    │   ├── content-planner/       # Visual Content Planner
    │   ├── inbox/                 # Social Inbox & Messages
    │   ├── media-library/         # Asset Management
    │   ├── posts/                 # Post Creation & Drafts
    │   └── preview/               # Decoupled Engineering Preview Workbench (v1.0)
    │
    ├── components/                 # React UI Components
    │   ├── business-platform/     # Executive Analytics & Health Monitors
    │   ├── landing/               # Commercial SaaS Landing Sections
    │   ├── layout/                # AdminShell, SidebarMenuEnhanced, HeaderProfileMenu
    │   ├── marketing/             # Feature Showcase & Interactive Orion Visualizer
    │   ├── pricing/               # Commercial Tier Matrix & FAQ
    │   ├── system/                # ErrorBoundary, Global Loaders
    │   ├── tasks/                 # Content Task & Approval Components
    │   ├── ui/                    # Design Tokens System (Button, Card, Modal, Input, Table)
    │   └── workflow/              # Workflow Shell, Header, Draft Manager
    │
    ├── config/                     # System Configurations
    │   ├── billingCatalog.ts      # Stripe Tier Definitions & Features
    │   ├── menu.config.json       # Sidebar Navigation Config
    │   └── permissions.ts         # RBAC Role Matrix
    │
    ├── contexts/                   # Global React Context Providers (Auth, Workspace, Mode, Navigation)
    │
    ├── lib/                        # Services, Repositories, & Utilities
    │   ├── ai/                    # Orion AI Engine & Provider Fallbacks
    │   ├── analytics/             # Metrics Tracking & Aggregation
    │   ├── firebase/              # Firestore Admin SDK, Rules, DB Converters
    │   ├── linkedin/              # LinkedIn OAuth & Publishing API
    │   ├── publishing/            # Social Platform Adapter Engine
    │   └── stripe/                # Stripe Sync & Webhook Handlers
    │
    ├── navigation/                 # Centralized Navigation Matrix (`routes.ts`)
    ├── styles/                     # CSS Tokens, Typography & HSL Theme Palettes
    └── types/                      # TypeScript Interfaces & Data Models
```

---

## 2. Structural Standards Compliance

- All active components map directly to the design tokens in `themes.css` and `themes.ts`.
- All routes comply with Next.js 15 App Router standards.
- Zero orphaned or un-indexed files remaining in source directories.

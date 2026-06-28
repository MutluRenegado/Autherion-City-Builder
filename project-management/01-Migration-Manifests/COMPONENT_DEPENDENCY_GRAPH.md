---
## Document Metadata
* **Purpose:** Component parent-child relationships and structure maps
* **Scope:** OrionHQ Renewed Project
* **Owner:** UI/UX Designer
* **Dependencies:** COMPONENT_INVENTORY.md
* **Related documents:** UI_INTELLIGENCE.md
* **Last updated:** 2026-06-26
---

# Component Dependency Graph

## Component Hierarchy Flow

Below is the Mermaid flowchart visualizing core parent-child layout relationships inside the dashboard layouts:

```mermaid
graph TD
  AdminShell["AdminShell (Sidebar/Header Layout)"] --> SidebarMenuEnhanced["SidebarMenuEnhanced"]
  AdminShell --> HeaderProfileMenu["HeaderProfileMenu"]
  AdminShell --> ContextPanel["ContextPanel"]
  AdminShell --> CommandPalette["CommandPalette"]
  AdminShell --> Breadcrumbs["Breadcrumbs"]
  
  SidebarMenuEnhanced --> workspaceSwitcher["workspaceSwitcher"]
  SidebarMenuEnhanced --> AccessibleMenu["AccessibleMenu"]
  
  ProtectedRoute["ProtectedRoute"] --> Login["/login Page"]
  ProtectedRoute --> AppContent["Main Content Area"]
```

### Component Dependency Registry

| Component | Dependency Imports | Imported By |
| --- | --- | --- |
| `AppMenu` | 2 internal files | 0 parent files |
| `ThemeSwitcher` | 2 internal files | 2 parent files |
| `ThemeToggle` | 2 internal files | 2 parent files |
| `UsageDashboard` | 0 internal files | 0 parent files |
| `ActivityMindMap` | 0 internal files | 0 parent files |
| `MenuTabs` | 0 internal files | 0 parent files |
| `Navlink` | 3 internal files | 0 parent files |
| `adminBillingPanel` | 0 internal files | 0 parent files |
| `ProtectedRoute` | 3 internal files | 0 parent files |
| `SignupForm` | 2 internal files | 0 parent files |
| `SocialLoginButtons` | 2 internal files | 0 parent files |
| `AIUsage` | 3 internal files | 1 parent files |
| `ChangelogPanel` | 3 internal files | 1 parent files |
| `ConversionFunnel` | 3 internal files | 1 parent files |
| `CustomerGrowth` | 3 internal files | 1 parent files |
| `DemoAnalytics` | 3 internal files | 1 parent files |
| `ExecutiveOverview` | 6 internal files | 1 parent files |
| `PlatformHealth` | 3 internal files | 1 parent files |
| `ProductFeedback` | 3 internal files | 1 parent files |
| `QuickActions` | 1 internal files | 1 parent files |
| `ROIAnalytics` | 3 internal files | 1 parent files |
| `ReferralCenter` | 3 internal files | 1 parent files |
| `ReportsCenter` | 3 internal files | 1 parent files |
| `SearchAnalytics` | 3 internal files | 1 parent files |
| `SecurityCenter` | 3 internal files | 1 parent files |
| `SecurityGate` | 4 internal files | 1 parent files |
| `TrialIntelligence` | 3 internal files | 1 parent files |
| `UserActivation` | 3 internal files | 1 parent files |
| `WorkspaceIntelligence` | 3 internal files | 1 parent files |
| `AISection` | 0 internal files | 0 parent files |

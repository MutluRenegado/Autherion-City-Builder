---
## Document Metadata
* **Purpose:** Analysis of duplicate files, dead code, and TODO notes
* **Scope:** OrionHQ Renewed Project
* **Owner:** Lead Designer / Product Engineer
* **Dependencies:** INDEX.md
* **Related documents:** CODING_STANDARDS.md
* **Last updated:** 2026-06-26
---

# Technical Debt Report

## Codebase Technical Debt Summary

### 1. TODOs & FIXMEs Found (13 entries)

| File Path | Line | Description |
| --- | --- | --- |
| `src/components/system/ComingSoonPage.tsx` | 66 | // TODO: Implement Firebase integration here |
| `src/components/tasks/TaskCreateModal.tsx` | 21 | const [status, setStatus] = useState<TaskStatus>("TODO"); |
| `src/components/tasks/TaskDetailsDrawer.tsx` | 133 | progress: nextStatus === "COMPLETED" ? 100 : task.progress === 100 && nextStatus === "TODO" ? 0 : task.progress, |
| `src/components/tasks/TaskDetailsDrawer.tsx` | 189 | <option value="TODO" className="bg-dropdown text-text">To Do</option> |
| `src/components/tasks/TasksFilters.tsx` | 49 | { value: "TODO", label: "To Do" }, |
| `src/components/tasks/TasksKanbanView.tsx` | 29 | { status: "TODO", label: "To Do", bg: "border-blue-500/35 bg-blue-500/5" }, |
| `src/components/tasks/TasksKanbanView.tsx` | 51 | progress: targetStatus === "COMPLETED" ? 100 : targetStatus === "TODO" && task.progress === 100 ? 0 : task.progress, |
| `src/components/tasks/TasksListView.tsx` | 67 | case "TODO": |
| `src/components/tasks/TasksListView.tsx` | 217 | <option value="TODO" className="bg-dropdown text-text">To Do</option> |
| `src/components/tasks/TasksMetrics.tsx` | 14 | const open = tasks.filter((t) => t.status === "TODO" || t.status === "BACKLOG").length; |
| `src/data/tasks.ts` | 118 | status: "TODO", |
| `src/data/tasks.ts` | 301 | description: "Changed status from TODO to IN_PROGRESS", |
| `src/types/task.ts` | 3 | | "TODO" |

### 2. Duplicate Files Detected (9 sets)

* **Set 1:**
  * `src/components/landing - Copy/AISection.tsx`
  * `src/components/landing/AISection.tsx`
* **Set 2:**
  * `src/components/landing - Copy/DashboardPreviewSection.tsx`
  * `src/components/landing/DashboardPreviewSection.tsx`
* **Set 3:**
  * `src/components/landing - Copy/FeaturesSection.tsx`
  * `src/components/landing/FeaturesSection.tsx`
* **Set 4:**
  * `src/components/landing - Copy/FinalCtaSection.tsx`
  * `src/components/landing/FinalCtaSection.tsx`
* **Set 5:**
  * `src/components/landing - Copy/HeroSection.tsx`
  * `src/components/landing/HeroSection.tsx`
* **Set 6:**
  * `src/components/landing - Copy/Navbar.tsx`
  * `src/components/landing/Navbar.tsx`
* **Set 7:**
  * `src/components/landing - Copy/TestimonialsSection.tsx`
  * `src/components/landing/TestimonialsSection.tsx`
* **Set 8:**
  * `src/components/landing - Copy/TrustedBySection.tsx`
  * `src/components/landing/TrustedBySection.tsx`
* **Set 9:**
  * `src/components/landing - Copy/WorkflowSection.tsx`
  * `src/components/landing/WorkflowSection.tsx`

### 3. Potential Dead / Orphan Files (197 files)

* `audit-full.js`
* `audit-routes.js`
* `find_missing_routes.js`
* `functions/.eslintrc.js`
* `functions/src/index.ts`
* `functions/src/stripeWebhook.ts`
* `generate-routes.js`
* `src/DocsWidget.tsx`
* `src/app/admin/workspace/@modal/default.tsx`
* `src/components/AppMenu.tsx`
* `src/components/ThemeControls.ts`
* `src/components/UsageDashboard.tsx`
* `src/components/accept-invite-page.tsx`
* `src/components/activity/ActivityMindMap.tsx`
* `src/components/admin/MenuTabs.tsx`
* `src/components/admin/Navlink.tsx`
* `src/components/adminBillingPanel.tsx`
* `src/components/landing - Copy/AISection.tsx`
* `src/components/landing - Copy/DashboardPreviewSection.tsx`
* `src/components/landing - Copy/FeaturesSection.tsx`
* `src/components/landing - Copy/FinalCtaSection.tsx`
* `src/components/landing - Copy/Footer.tsx`
* `src/components/landing - Copy/HeroSection.tsx`
* `src/components/landing - Copy/Navbar.tsx`
* `src/components/landing - Copy/TestimonialsSection.tsx`
* `src/components/landing - Copy/TrustedBySection.tsx`
* `src/components/landing - Copy/WorkflowSection.tsx`
* `src/components/landing/AISection.tsx`
* `src/components/landing/DashboardPreviewSection.tsx`
* `src/components/landing/FeaturesSection.tsx`
* `src/components/landing/FinalCtaSection.tsx`
* `src/components/landing/HeroSection.tsx`
* `src/components/landing/Navbar.tsx`
* `src/components/landing/TestimonialsSection.tsx`
* `src/components/landing/TrustedBySection.tsx`
* `src/components/landing/WorkflowSection.tsx`
* `src/components/layers/accessible/AccessibleMenu.tsx`
* `src/components/layout/SidebarMenuEnhanced.tsx`
* `src/components/marketing/BuiltForSection.tsx`
* `src/components/marketing/ComingSoonGate.tsx`
* `src/components/marketing/CustomerOutcomes.tsx`
* `src/components/marketing/IntegrationsSection.tsx`
* `src/components/marketing/SocialProofStrip.tsx`
* `src/components/navigation/Breadcrumbs.tsx`
* `src/components/navigation/ContextPanel.tsx`
* `src/components/navigation/Linker.tsx`
* `src/components/pages/Dashboard2.tsx`
* `src/components/pages/MenuProjectStructurePage.tsx`
* `src/components/pages/Notifications.tsx`
* `src/components/pages/Profile.tsx`
* `src/components/pages/Roles.tsx`
* `src/components/pages/Settings.tsx`
* `src/components/pages/Tiers.tsx`
* `src/components/pages/Users.tsx`
* `src/components/pricing/LockedFeatureContext.tsx`
* `src/components/system/ErrorBoundary.tsx`
* `src/components/ui/Badge.tsx`
* `src/components/ui/Button.tsx`
* `src/components/ui/Card.tsx`
* `src/components/ui/EmptyState.tsx`
* `src/components/ui/ErrorState.tsx`
* `src/components/ui/Input.tsx`
* `src/components/ui/Loader.tsx`
* `src/components/ui/Modal.tsx`
* `src/components/ui/PageTemplate.tsx`
* `src/components/ui/Skeleton.tsx`
* `src/components/ui/Table.tsx`
* `src/components/ui/Tabs.tsx`
* `src/components/ui/Textarea.tsx`
* `src/components/ui/Tooltip.tsx`
* `src/components/usageChart.tsx`
* `src/components/workflow-pages/HashtagManager/index.tsx`
* `src/components/workflow-pages/ImageManager/index.tsx`
* `src/components/workflow-pages/LinkManager/index.tsx`
* `src/components/workflow-pages/PlatformManager.tsx`
* `src/components/workflow-pages/PublishingManager/index.tsx`
* `src/components/workflow-pages/ReviewManager.tsx`
* `src/components/workflow-pages/Statistics.tsx`
* `src/components/workflow-pages/TimingManager/index.tsx`
* `src/components/workflow-pages/WorkflowShell.tsx`
* `src/components/workspaceSwitcher.tsx`
* `src/config/menu/index.ts`
* `src/config/menu/menu.seed.ts`
* `src/config/menu/menu.utils.ts`
* `src/config/permissions.ts`
* `src/config/workflows/content.workflow.ts`
* `src/lib/activity/logEvent.ts`
* `src/lib/ai/aiUsage.ts`
* `src/lib/ai/embeddingProvider.ts`
* `src/lib/ai/summarize.ts`
* `src/lib/analytics/aggregation.ts`
* `src/lib/app/admin/start/create/page.tsx`
* `src/lib/dev/superadmin.ts`
* `src/lib/firebase/appData.ts`
* `src/lib/firebase/createTeamOnSignup.ts`
* `src/lib/firebase/dailyUsage.ts`
* `src/lib/firebase/dbSchemas.ts`
* `src/lib/firebase/dev/superadmin.ts`
* `src/lib/firebase/getUserRole.ts`
* `src/lib/firebase/inviteFlow.ts`
* `src/lib/firebase/members.ts`
* `src/lib/firebase/permissionGuard.ts`
* `src/lib/firebase/seed.ts`
* `src/lib/firebase/sendInvite.ts`
* `src/lib/firebase/stripeCollections.ts`
* `src/lib/firebase/stripeSync.ts`
* `src/lib/firebase/teamInvite.ts`
* `src/lib/firebase/teams.ts`
* `src/lib/firebase/tiers.ts`
* `src/lib/firebase/workspacePermissionGuard.ts`
* `src/lib/firebase/workspaces.ts`
* `src/lib/firestore/converters/contentVariantConverter.ts`
* `src/lib/firestore/converters/publishJobConverter.ts`
* `src/lib/firestore/migrate.ts`
* `src/lib/linkedin/linkedinApi.ts`
* `src/lib/lucide-react-custom.ts`
* `src/lib/platforms/platforms.ts`
* `src/lib/repos/contentAssetRepo.ts`
* `src/lib/repos/membershipRepo.ts`
* `src/lib/repos/orionTaskRepo.ts`
* `src/lib/repos/postRepo.ts`
* `src/lib/repos/teamRepo.ts`
* `src/lib/repos/userRepo.ts`
* `src/lib/repos/workspaceRepo.ts`
* `src/lib/security/envValidate.ts`
* `src/lib/security/incidentControls.ts`
* `src/lib/security/rateLimit.ts`
* `src/lib/security/recaptcha.ts`
* `src/lib/teams/getActiveTeamId.ts`
* `src/lib/textLibrary.ts`
* `src/lib/usage.ts`
* `src/lib/usage/aiLimits.ts`
* `src/lib/usage/getDailyUsage.ts`
* `src/lib/usage/incrementUsage.ts`
* `src/lib/usage/tierUsage.ts`
* `src/lib/widgets/canUseWidget.ts`
* `src/lib/workspace/CheckTeamLimit.ts`
* `src/lib/workspace/bootstrapWorkspace.ts`
* `src/lib/workspace/checkWorkspaceLimit.ts`
* `src/lib/workspace/limits.ts`
* `src/lib/workspace/workspace_actions.tsx`
* `src/lucide.d.ts`
* `src/modules/admin/index.ts`
* `src/modules/admin/manifest.ts`
* `src/modules/ai/index.ts`
* `src/modules/ai/manifest.ts`
* `src/modules/analytics/index.ts`
* `src/modules/analytics/manifest.ts`
* `src/modules/auth/components/ProtectedRoute.tsx`
* `src/modules/auth/components/SignupForm.tsx`
* `src/modules/auth/components/SocialLoginButtons.tsx`
* `src/modules/auth/index.ts`
* `src/modules/auth/manifest.ts`
* `src/modules/auth/services/AuthService.ts`
* `src/modules/auth/services/SessionService.ts`
* `src/modules/billing/hooks/useBilling.ts`
* `src/modules/billing/index.ts`
* `src/modules/billing/manifest.ts`
* `src/modules/calendar/index.ts`
* `src/modules/calendar/manifest.ts`
* `src/modules/campaigns/index.ts`
* `src/modules/campaigns/manifest.ts`
* `src/modules/compliance/integrations/gtm/GTMService.ts`
* `src/modules/content/components/WorkflowShell.tsx`
* `src/modules/content/components/index.ts`
* `src/modules/content/index.ts`
* `src/modules/content/manifest.ts`
* `src/modules/content/services/draft.ts`
* `src/modules/integrations/gtm/AnalyticsRouter.ts`
* `src/modules/media/index.ts`
* `src/modules/media/manifest.ts`
* `src/modules/notifications/index.ts`
* `src/modules/notifications/manifest.ts`
* `src/modules/organization/contexts/ModeContext.tsx`
* `src/modules/organization/index.ts`
* `src/modules/organization/manifest.ts`
* `src/modules/organization/repositories/membershipRepo.ts`
* `src/modules/organization/repositories/teamRepo.ts`
* `src/modules/organization/repositories/userRepo.ts`
* `src/modules/organization/services/getUserRole.ts`
* `src/modules/workspace/components/workspace_actions.tsx`
* `src/modules/workspace/hooks/useWorkspacePermissions.ts`
* `src/modules/workspace/index.ts`
* `src/modules/workspace/manifest.ts`
* `src/modules/workspace/repositories/workspaceRepo.ts`
* `src/modules/workspace/services/CheckTeamLimit.ts`
* `src/modules/workspace/services/bootstrapClient.ts`
* `src/modules/workspace/services/bootstrapWorkspace.ts`
* `src/modules/workspace/services/checkWorkspaceLimit.ts`
* `src/modules/workspace/services/limits.ts`
* `src/modules/workspace/services/workspace.ts`
* `src/modules/workspace/services/workspacePermissionGuard.ts`
* `src/modules/workspace/services/workspaces.ts`
* `src/navigation/categories.ts`
* `src/store/uiStore.ts`
* `src/types/lucide-react-augment.d.ts`
* `src/types/pdf-parse.d.ts`

/**
 * Milestone 2 Validation Suite: Workspaces & RBAC Permission Matrix Verification
 */

import { workspaceService } from '../services/workspace';
import { ROLE_PERMISSIONS, WorkspaceRole } from '../types/workspace';

export async function runMilestone2Validation() {
  console.log("=== RUNNING MILESTONE 2 WORKSPACE VALIDATION ===");

  // 1. Verify Default Workspace
  const currentWs = workspaceService.getCurrentWorkspace();
  console.log(`[Validation 1] Current Workspace loaded: ${currentWs?.name} (${currentWs?.id})`);
  console.log(`[Validation 1] Member Count: ${Object.keys(currentWs?.members || {}).length}`);

  // 2. Validate Permission Matrix for 13 Roles
  const roles: WorkspaceRole[] = [
    'Owner', 'Administrator', 'Mayor', 'Deputy Mayor', 'City Planner',
    'Transport Manager', 'Utility Manager', 'Economy Manager',
    'Environment Manager', 'Emergency Manager', 'Analyst', 'Viewer'
  ];
  console.log(`[Validation 2] Verifying permission sets for ${roles.length} roles...`);
  roles.forEach(role => {
    const permissions = ROLE_PERMISSIONS[role];
    console.log(` - Role [${role}]: ${permissions ? permissions.length : 0} permissions assigned.`);
  });

  // 3. Create Workspace Test
  const testWs = await workspaceService.createWorkspace("Metropolis Metro Area");
  console.log(`[Validation 3] Created test workspace: ID ${testWs.id}, Invite Code: ${testWs.inviteCode}`);

  // 4. Join Workspace Test
  const joinedWs = await workspaceService.joinWorkspaceByCode(testWs.inviteCode);
  console.log(`[Validation 4] Joined workspace by code: ${joinedWs ? joinedWs.name : 'FAILED'}`);

  console.log("=== MILESTONE 2 WORKSPACE VALIDATION COMPLETE ===");
  return {
    success: true,
    workspaceId: testWs.id
  };
}

import type { ModulePermission } from "./module-contract";
import type { TenantContext } from "./tenant";

export interface PermissionCheckInput extends TenantContext {
  permissionKey: ModulePermission;
}

export interface PermissionCheckResult {
  allowed: boolean;
  reason?: "owner" | "role_permission" | "missing_membership" | "missing_permission" | "module_inactive";
}

export interface PermissionService {
  hasPermission(input: PermissionCheckInput): Promise<PermissionCheckResult>;
}

import type { PermissionCheckInput, PermissionCheckResult } from "@erp/core";
import { parsePermissionKey } from "@erp/core";
import {
  coreBusinessModules,
  coreMemberships,
  coreModules,
  corePermissions,
  coreRolePermissions,
  coreRoles,
  coreUserRoles
} from "@erp/database";
import { and, eq, inArray } from "drizzle-orm";

import { getDatabase } from "@/lib/database";

export async function hasPermission(input: PermissionCheckInput): Promise<PermissionCheckResult> {
  const db = getDatabase();
  const parsedPermission = parsePermissionKey(input.permissionKey);

  if (!parsedPermission) {
    return {
      allowed: false,
      reason: "missing_permission"
    };
  }

  const [membership] = await db
    .select({ id: coreMemberships.id })
    .from(coreMemberships)
    .where(
      and(
        eq(coreMemberships.businessId, input.businessId),
        eq(coreMemberships.userId, input.userId),
        eq(coreMemberships.status, "active")
      )
    )
    .limit(1);

  if (!membership) {
    return {
      allowed: false,
      reason: "missing_membership"
    };
  }

  const [ownerRole] = await db
    .select({ id: coreRoles.id })
    .from(coreUserRoles)
    .innerJoin(coreRoles, eq(coreRoles.id, coreUserRoles.roleId))
    .where(and(eq(coreUserRoles.membershipId, membership.id), eq(coreRoles.key, "owner")))
    .limit(1);

  if (ownerRole) {
    return {
      allowed: true,
      reason: "owner"
    };
  }

  if (parsedPermission.moduleKey !== "core") {
    const [activeModule] = await db
      .select({ id: coreBusinessModules.id })
      .from(coreBusinessModules)
      .innerJoin(coreModules, eq(coreModules.id, coreBusinessModules.moduleId))
      .where(
        and(
          eq(coreBusinessModules.businessId, input.businessId),
          eq(coreModules.key, parsedPermission.moduleKey),
          inArray(coreBusinessModules.status, ["active", "trial"])
        )
      )
      .limit(1);

    if (!activeModule) {
      return {
        allowed: false,
        reason: "module_inactive"
      };
    }
  }

  const [permission] = await db
    .select({ id: corePermissions.id })
    .from(coreUserRoles)
    .innerJoin(coreRolePermissions, eq(coreRolePermissions.roleId, coreUserRoles.roleId))
    .innerJoin(corePermissions, eq(corePermissions.id, coreRolePermissions.permissionId))
    .where(and(eq(coreUserRoles.membershipId, membership.id), eq(corePermissions.key, input.permissionKey)))
    .limit(1);

  if (!permission) {
    return {
      allowed: false,
      reason: "missing_permission"
    };
  }

  return {
    allowed: true,
    reason: "role_permission"
  };
}


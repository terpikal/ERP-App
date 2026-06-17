import { systemRoleDefinitions, type SystemRoleKey } from "@erp/core";
import {
  corePermissions,
  coreRolePermissions,
  coreRoles,
  coreUserRoles
} from "@erp/database";
import { and, eq, inArray } from "drizzle-orm";

import { getDatabase } from "@/lib/database";

export interface EnsureDefaultRolesInput {
  businessId: number;
}

export interface AssignSystemRoleInput {
  membershipId: number;
  businessId: number;
  roleKey: SystemRoleKey;
}

export async function ensureDefaultRolesForBusiness(input: EnsureDefaultRolesInput) {
  const db = getDatabase();

  return db.transaction(async (tx) => {
    const roles = [];

    for (const role of systemRoleDefinitions) {
      const [storedRole] = await tx
        .insert(coreRoles)
        .values({
          businessId: input.businessId,
          description: role.description,
          isSystem: true,
          key: role.key,
          name: role.name
        })
        .onConflictDoUpdate({
          set: {
            description: role.description,
            isSystem: true,
            name: role.name
          },
          target: [coreRoles.businessId, coreRoles.key]
        })
        .returning();

      if (storedRole) {
        roles.push(storedRole);
      }

      if (storedRole && role.permissions.length > 0) {
        const existingPermissions = await tx
          .select({ id: corePermissions.id, key: corePermissions.key })
          .from(corePermissions)
          .where(inArray(corePermissions.key, [...role.permissions]));

        for (const permission of existingPermissions) {
          await tx
            .insert(coreRolePermissions)
            .values({
              permissionId: permission.id,
              roleId: storedRole.id
            })
            .onConflictDoNothing({
              target: [coreRolePermissions.roleId, coreRolePermissions.permissionId]
            });
        }
      }
    }

    return roles;
  });
}

export async function assignSystemRoleToMembership(input: AssignSystemRoleInput) {
  const db = getDatabase();
  const [role] = await db
    .select({ id: coreRoles.id })
    .from(coreRoles)
    .where(and(eq(coreRoles.businessId, input.businessId), eq(coreRoles.key, input.roleKey)))
    .limit(1);

  if (!role) {
    throw new Error(`System role "${input.roleKey}" does not exist for business ${input.businessId}.`);
  }

  await db
    .insert(coreUserRoles)
    .values({
      membershipId: input.membershipId,
      roleId: role.id
    })
    .onConflictDoNothing({
      target: [coreUserRoles.membershipId, coreUserRoles.roleId]
    });

  return role;
}

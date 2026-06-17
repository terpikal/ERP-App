import type { PermissionKey } from "./permission-contract";

export type SystemRoleKey = "owner" | "admin" | "member";

export interface SystemRoleDefinition {
  key: SystemRoleKey;
  name: string;
  description: string;
  isOwner?: boolean;
  permissions: PermissionKey[];
}

export const corePermissionKeys = [
  "core.business.read",
  "core.business.update",
  "core.member.read",
  "core.member.invite",
  "core.member.manage",
  "core.role.read",
  "core.role.manage",
  "core.module.read",
  "core.module.activate",
  "core.module.deactivate"
] as const satisfies readonly PermissionKey[];

export const systemRoleDefinitions = [
  {
    key: "owner",
    name: "Owner",
    description: "Business owner with full access in this business.",
    isOwner: true,
    permissions: []
  },
  {
    key: "admin",
    name: "Admin",
    description: "Business admin with operational Core App access.",
    permissions: [
      "core.business.read",
      "core.business.update",
      "core.member.read",
      "core.member.invite",
      "core.member.manage",
      "core.role.read",
      "core.module.read",
      "core.module.activate",
      "core.module.deactivate"
    ]
  },
  {
    key: "member",
    name: "Member",
    description: "Default member with read-only Core App access.",
    permissions: ["core.business.read", "core.module.read"]
  }
] as const satisfies readonly SystemRoleDefinition[];

export function getSystemRoleDefinition(roleKey: SystemRoleKey): SystemRoleDefinition | undefined {
  return systemRoleDefinitions.find((role) => role.key === roleKey);
}

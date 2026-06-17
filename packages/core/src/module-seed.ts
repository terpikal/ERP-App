import type { ModuleContract } from "./module-contract";
import { parsePermissionKey, type PermissionKey } from "./permission-contract";

export interface ModuleSeedRow {
  key: string;
  name: string;
  description: string | null;
  routePrefix: string;
  icon: string | null;
  status: "active";
}

export interface PermissionSeedRow {
  key: PermissionKey;
  moduleKey: string;
  name: string;
  description: string | null;
}

export interface ModuleSeedPlan {
  modules: ModuleSeedRow[];
  permissions: PermissionSeedRow[];
}

export function createModuleSeedPlan(input: {
  corePermissions: readonly PermissionKey[];
  modules: readonly ModuleContract[];
}): ModuleSeedPlan {
  const moduleRows = input.modules.map((moduleConfig) => ({
    description: moduleConfig.description || null,
    icon: moduleConfig.icon || null,
    key: moduleConfig.key,
    name: moduleConfig.name,
    routePrefix: moduleConfig.routePrefix,
    status: "active" as const
  }));

  const permissionKeys = [...input.corePermissions, ...input.modules.flatMap((moduleConfig) => moduleConfig.permissions)];
  const dedupedPermissionKeys = [...new Set(permissionKeys)];

  const permissionRows = dedupedPermissionKeys.map((permissionKey) => {
    const parsed = parsePermissionKey(permissionKey);

    if (!parsed) {
      throw new Error(`Cannot seed invalid permission key: ${permissionKey}`);
    }

    return {
      description: null,
      key: permissionKey,
      moduleKey: parsed.moduleKey,
      name: formatPermissionName(parsed.resourceKey, parsed.action)
    };
  });

  return {
    modules: moduleRows,
    permissions: permissionRows
  };
}

function formatPermissionName(resourceKey: string, action: string) {
  const resourceName = resourceKey
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
  const actionName = action.charAt(0).toUpperCase() + action.slice(1);

  return `${resourceName} ${actionName}`;
}

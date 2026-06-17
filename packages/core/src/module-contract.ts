import { isPermissionKey, parsePermissionKey, type PermissionKey } from "./permission-contract";
import type { RouteMetadata } from "./route-contract";

export type ModulePermission = PermissionKey;
export type ModuleKey = Lowercase<string>;
export type ModuleRoutePrefix = `/app/${ModuleKey}`;

export interface ModuleNavigationItem {
  id: string;
  label: string;
  path: ModuleRoutePrefix | `${ModuleRoutePrefix}/${string}`;
  icon?: string;
  permission?: ModulePermission;
  children?: ModuleNavigationItem[];
}

export interface ModuleContract {
  key: ModuleKey;
  name: string;
  description: string;
  routePrefix: ModuleRoutePrefix;
  icon: string;
  permissions: ModulePermission[];
  navigation: ModuleNavigationItem[];
  routes: RouteMetadata[];
  activationRequirements: string[];
}

export interface RegisteredModule extends ModuleContract {
  enabled: boolean;
}

export interface ModuleContractValidationResult {
  valid: boolean;
  errors: string[];
}

const moduleKeyPattern = /^[a-z][a-z0-9-]*$/;

export function createModuleRoutePrefix(moduleKey: ModuleKey): ModuleRoutePrefix {
  return `/app/${moduleKey}`;
}

export function isModuleKey(value: string): value is ModuleKey {
  return moduleKeyPattern.test(value);
}

export function validateModuleContract(moduleConfig: ModuleContract): ModuleContractValidationResult {
  const errors: string[] = [];
  const permissions = new Set(moduleConfig.permissions);

  if (!isModuleKey(moduleConfig.key)) {
    errors.push(`Module key "${moduleConfig.key}" must be lowercase kebab-case.`);
  }

  if (moduleConfig.routePrefix !== createModuleRoutePrefix(moduleConfig.key)) {
    errors.push(`Module routePrefix must be /app/${moduleConfig.key}.`);
  }

  for (const permission of moduleConfig.permissions) {
    const parsed = parsePermissionKey(permission);

    if (!isPermissionKey(permission) || !parsed) {
      errors.push(`Permission "${permission}" is not a valid permission key.`);
      continue;
    }

    if (parsed.moduleKey !== moduleConfig.key) {
      errors.push(`Permission "${permission}" must start with module key "${moduleConfig.key}".`);
    }
  }

  if (permissions.size !== moduleConfig.permissions.length) {
    errors.push("Module permissions must not contain duplicates.");
  }

  collectNavigationErrors(moduleConfig.navigation, moduleConfig, permissions, errors);
  collectRouteErrors(moduleConfig.routes, moduleConfig, permissions, errors);

  return {
    errors,
    valid: errors.length === 0
  };
}

function collectNavigationErrors(
  navigationItems: readonly ModuleNavigationItem[],
  moduleConfig: ModuleContract,
  permissions: ReadonlySet<ModulePermission>,
  errors: string[]
) {
  for (const item of navigationItems) {
    if (!item.path.startsWith(moduleConfig.routePrefix)) {
      errors.push(`Navigation item "${item.id}" path must start with ${moduleConfig.routePrefix}.`);
    }

    if (item.permission && !permissions.has(item.permission)) {
      errors.push(`Navigation item "${item.id}" references unknown permission "${item.permission}".`);
    }

    if (item.children?.length) {
      collectNavigationErrors(item.children, moduleConfig, permissions, errors);
    }
  }
}

function collectRouteErrors(
  routes: readonly RouteMetadata[],
  moduleConfig: ModuleContract,
  permissions: ReadonlySet<ModulePermission>,
  errors: string[]
) {
  for (const route of routes) {
    if (!route.path.startsWith(moduleConfig.routePrefix)) {
      errors.push(`Route "${route.path}" must start with ${moduleConfig.routePrefix}.`);
    }

    if (route.access.moduleKey !== moduleConfig.key) {
      errors.push(`Route "${route.path}" must declare moduleKey "${moduleConfig.key}".`);
    }

    if (route.access.requiresAuth !== true) {
      errors.push(`Route "${route.path}" must require auth.`);
    }

    if (route.access.requiresBusiness !== true) {
      errors.push(`Route "${route.path}" must require business context.`);
    }

    if (route.access.requiresActiveModule !== true) {
      errors.push(`Route "${route.path}" must require active module.`);
    }

    if (route.access.permission && !permissions.has(route.access.permission)) {
      errors.push(`Route "${route.path}" references unknown permission "${route.access.permission}".`);
    }
  }
}

export type PermissionModuleKey = Lowercase<string>;
export type PermissionResourceKey = Lowercase<string>;

export type PermissionAction =
  | "activate"
  | "approve"
  | "create"
  | "deactivate"
  | "delete"
  | "export"
  | "import"
  | "invite"
  | "manage"
  | "read"
  | "reject"
  | "update";

export type PermissionKey = `${PermissionModuleKey}.${PermissionResourceKey}.${PermissionAction}`;

export interface ParsedPermissionKey {
  moduleKey: PermissionModuleKey;
  resourceKey: PermissionResourceKey;
  action: PermissionAction;
}

export const permissionActions: readonly PermissionAction[] = [
  "activate",
  "approve",
  "create",
  "deactivate",
  "delete",
  "export",
  "import",
  "invite",
  "manage",
  "read",
  "reject",
  "update"
];

const permissionKeyPattern = /^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/;

export function buildPermissionKey(input: ParsedPermissionKey): PermissionKey {
  return `${input.moduleKey}.${input.resourceKey}.${input.action}`;
}

export function parsePermissionKey(permissionKey: string): ParsedPermissionKey | null {
  if (!permissionKeyPattern.test(permissionKey)) {
    return null;
  }

  const [moduleKey, resourceKey, action] = permissionKey.split(".");

  if (!moduleKey || !resourceKey || !isPermissionAction(action)) {
    return null;
  }

  return {
    action,
    moduleKey: moduleKey as PermissionModuleKey,
    resourceKey: resourceKey as PermissionResourceKey
  };
}

export function isPermissionKey(permissionKey: string): permissionKey is PermissionKey {
  return parsePermissionKey(permissionKey) !== null;
}

export function isPermissionAction(value: string | undefined): value is PermissionAction {
  return permissionActions.includes(value as PermissionAction);
}

export function groupPermissionKeysByModule(permissionKeys: readonly PermissionKey[]) {
  return permissionKeys.reduce<Record<string, PermissionKey[]>>((grouped, permissionKey) => {
    const parsed = parsePermissionKey(permissionKey);

    if (!parsed) {
      return grouped;
    }

    const modulePermissions = grouped[parsed.moduleKey] ?? [];
    modulePermissions.push(permissionKey);
    grouped[parsed.moduleKey] = modulePermissions;

    return grouped;
  }, {});
}

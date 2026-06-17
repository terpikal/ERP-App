# Access Control and Module Registry

Status: In Review  
Sprint: Sprint 4  
Tasks: S4-BE-01, S4-BE-02, S4-BE-03

## Scope

Dokumen ini mencatat implementasi awal permission checker, default role baseline, dan module registry loader.

## Permission Checker

Implementation:

```text
apps/web/src/features/access/permission-service.ts
```

Input:

```ts
{
  userId: number;
  businessId: number;
  permissionKey: PermissionKey;
}
```

Decision order:

1. Validate permission key.
2. Resolve active membership for `(business_id, user_id)`.
3. If membership has `owner` role, allow with reason `owner`.
4. If permission module is not `core`, require active/trial module activation.
5. Check role permission through:

```text
core_user_roles
-> core_role_permissions
-> core_permissions
```

Failure reasons:

```text
missing_membership
module_inactive
missing_permission
```

## Default Roles

Source:

```text
packages/core/src/default-roles.ts
apps/web/src/features/access/default-roles.ts
```

Baseline:

| Role | Rule |
|---|---|
| `owner` | Short-circuits permission checks inside the business |
| `admin` | Operational Core App permissions |
| `member` | Read-only Core App baseline |

Business setup now ensures default roles exist and assigns `owner` to the creator membership.

Permission attachment for admin/member only attaches permissions that already exist in `core_permissions`. Full seed is handled by S4-BE-04.

## Module Registry Loader

Source:

```text
packages/core/src/module-registry.ts
apps/web/src/features/modules/registry.ts
```

Current registry:

```text
@erp/module-hris
```

Validation:

- Duplicate module keys rejected.
- Each module config is validated via `validateModuleContract`.
- HRIS placeholder config is the first module template.

## Deferred

- Seeding `core_modules` and `core_permissions` from registry.
- Runtime module activation service.
- Permission denied UI.
- Route guard middleware integration.


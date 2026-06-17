# Route Metadata Contract

Status: In Review  
Sprint: Sprint 4  
Task: S4-ARC-03

## Goal

Route metadata menjelaskan guard apa yang harus dipenuhi sebelum sebuah route dapat diakses. Metadata ini akan dipakai oleh route guard, navigation generation, permission denied state, dan module locked state.

## Source of Truth

```text
packages/core/src/route-contract.ts
```

## Shape

```ts
{
  path: "/app/hris/employees",
  label: "Employees",
  layout: "module",
  access: {
    requiresAuth: true,
    requiresBusiness: true,
    requiredMembershipStatus: "active",
    moduleKey: "hris",
    requiresActiveModule: true,
    permission: "hris.employee.read"
  }
}
```

## Layout Types

| Layout | Usage |
|---|---|
| `public` | Login/register or public route |
| `auth` | Auth-only layout before app shell |
| `app` | Core app shell route |
| `module` | Module route inside app shell |

## Access Fields

| Field | Meaning |
|---|---|
| `requiresAuth` | User must be logged in |
| `requiresBusiness` | Active business context is required |
| `requiredMembershipStatus` | Usually `active` for protected app routes |
| `moduleKey` | Module context required by route |
| `requiresActiveModule` | Business must have activated the module |
| `permission` | Permission key required to access route/action |

## Guard Order

Route guard should evaluate in this order:

1. Auth session.
2. Active business.
3. Active membership.
4. Active module, if `moduleKey` exists.
5. Permission, if `permission` exists.

Recommended failure mapping:

| Failure | Route/UI |
|---|---|
| Missing auth | Redirect `/login` |
| Missing business | Redirect `/business/setup` |
| Missing/invalid membership | Locked state: not business member |
| Module inactive | Locked state: module inactive |
| Missing permission | Locked state: permission denied |

## Public Routes

Public routes can use helper:

```ts
publicRoute("/login", "Login")
```

Public routes must not declare business, module, or permission requirements.

## Authenticated Routes

Authenticated routes can use helper:

```ts
authenticatedRoute("/app/modules", "Modules", {
  requiresBusiness: true,
  requiredMembershipStatus: "active",
  permission: "core.module.read"
})
```

## Module Routes

Module routes must:

- start with module `routePrefix`
- set `layout: "module"`
- set `access.requiresAuth: true`
- set `access.requiresBusiness: true`
- set `access.requiredMembershipStatus: "active"`
- set `access.moduleKey`
- set `access.requiresActiveModule: true`
- set `access.permission` when page/action is restricted

## Deferred

- Declarative server middleware integration.
- Route-level data preloading.
- Nested route inheritance.
- Permission denied UI implementation.


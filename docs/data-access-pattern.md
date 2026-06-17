# Repository and Service Pattern

Status: Accepted
Sprint: Sprint 2

## Goal

Keep database access tenant-aware and prevent pages from querying tables directly.

## Layers

```text
apps/web
  -> service functions
  -> repositories
  -> @erp/database schema/client
```

## Rules

- Pages and React components do not call Drizzle directly.
- Repositories own SQL/query composition.
- Services own business workflow and permission decisions.
- Business-scoped repository functions must receive `businessId`.
- User-scoped access checks must receive `userId`.
- Core App must not import internal business logic from modules.

## Shared Contracts

Defined in `@erp/core`:

```text
TenantContext
PermissionService
CoreContextService
TenantScopedRepository
RepositoryResult
RepositoryListResult
```

## Tenant Context

Use:

```ts
type TenantContext = {
  businessId: number;
  userId: number;
};
```

No business-scoped query should run without this context or an explicit architecture exception.

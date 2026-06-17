# Package Boundaries and Import Convention

Status: Accepted
Sprint Task: S0-ARC-01

## Package Ownership

| Package | Owner Area | Responsibility |
| --- | --- | --- |
| `apps/web` | App/Foundation | Next.js app shell, routes, page composition, module entry points. |
| `@erp/core` | Architecture/Core | Shared domain contracts, permission helpers, module registry types. |
| `@erp/database` | Backend/Data | Drizzle schema, database client, migrations, seed workflow. |
| `@erp/design-system` | Frontend/Design | ERP reusable UI components adopted from `smartclock-ai`. |
| `@erp/module-hris` | Module/HRIS | HRIS module metadata, routes, permissions, and module-specific logic. |

## Import Direction

Allowed:

```text
apps/web -> @erp/core
apps/web -> @erp/database
apps/web -> @erp/design-system
apps/web -> @erp/module-hris
@erp/module-hris -> @erp/core
@erp/database -> @erp/core
@erp/design-system -> @erp/core
```

Avoid:

```text
@erp/core -> apps/web
@erp/core -> @erp/module-hris
@erp/core -> @erp/design-system
@erp/module-hris -> apps/web
```

Rule: Core may define contracts, but Core must not import module business logic.

## Naming

- Internal packages use `@erp/*`.
- Business modules use `@erp/module-{moduleKey}`.
- Module route prefix uses `/app/{moduleKey}`.
- Module permission prefix uses `{moduleKey}.{domain}.{action}`.

## Design System Boundary

ERP pages must use `@erp/design-system` once components are adopted. Direct imports from `smartclock-ai` are not allowed in Core App runtime.

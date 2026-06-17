# Database Naming Convention

Status: Accepted
Sprint Task: S0-ARC-02

## Core Rules

- Database target is Supabase PostgreSQL.
- ORM is Drizzle ORM.
- Migration tool is Drizzle Kit.
- All business-scoped tables must include `business_id`.
- All operational tables should include `created_at` and `updated_at`.
- Table names use snake_case.

## Prefix Strategy

| Area | Prefix | Examples |
| --- | --- | --- |
| Core platform | `core_` | `core_users`, `core_businesses`, `core_modules` |
| HRIS module | `hris_` | `hris_employees`, `hris_attendance_records` |
| Finance module | `finance_` | `finance_invoices`, `finance_payments` |
| Inventory module | `inventory_` | `inventory_items`, `inventory_stock_movements` |

## Core Schema v1

```text
core_users
core_businesses
core_memberships
core_roles
core_permissions
core_role_permissions
core_user_roles
core_modules
core_business_modules
core_invitations
```

## Permission Naming

```text
core.business.read
core.business.update
core.member.invite
core.member.manage
core.module.read
core.module.activate
core.module.deactivate
hris.employee.read
hris.employee.create
```

## Migration Review

Every migration must be reviewed for:

- tenant isolation
- table ownership
- naming consistency
- indexes for foreign keys and common filters
- no generic catch-all table without clear owner

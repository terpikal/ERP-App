# Core Database Schema v1

Status: Accepted
Sprint: Sprint 2

## Tooling

- Database: Supabase PostgreSQL
- ORM: Drizzle ORM
- Migration: Drizzle Kit
- Schema package: `packages/database`

## Tables

Core schema v1:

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

## Identity and Auth Mapping

`core_users.id` is the internal application id.

`core_users.auth_user_id` stores `auth.users.id` from Supabase Auth.

Passwords are not stored in Core App tables for MVP.

## Tenant-Aware Tables

The following tables are directly business-scoped:

```text
core_memberships.business_id
core_roles.business_id
core_business_modules.business_id
core_invitations.business_id
```

Future module tables must include `business_id`.

## Access Model

- `core_roles` contains business-specific roles and optional system roles.
- `core_permissions` contains global permission keys grouped by `module_key`.
- `core_role_permissions` maps roles to permissions.
- `core_user_roles` maps a membership to roles.
- Direct user permissions are not part of MVP.

## Module Activation

- `core_modules` stores available module registry rows.
- `core_business_modules` stores activation status per business.

Allowed activation statuses:

```text
active
inactive
trial
locked
```

## Index Strategy

Schema v1 includes:

- unique index on Supabase auth user mapping
- unique business slug
- unique membership by `(business_id, user_id)`
- unique role key by `(business_id, key)`
- unique permission key
- unique module key
- unique business module by `(business_id, module_id)`
- foreign key indexes for common joins and cascades
- composite indexes for common tenant/status lookups

## RLS

RLS is deferred by ADR 0001 until the Core query guard and tenant schema are stable.

When RLS is introduced, policies must not use user-editable metadata for authorization.

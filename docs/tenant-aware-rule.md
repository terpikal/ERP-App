# Tenant-Aware Rule

Status: Accepted
Sprint: Sprint 2

## Rule

Every business-scoped operation must include `businessId`.

Every permission-sensitive operation must include both:

```text
businessId
userId
```

## Applies To

- module activation
- membership lookup
- role assignment
- permission checks
- module data access
- future HRIS, Finance, Inventory, CRM, Advertiser tables

## Required Query Shape

Good:

```text
where business_id = context.businessId
```

Bad:

```text
where user_id = context.userId
```

User id alone is not enough because one user can belong to multiple businesses.

## Future RLS

RLS is still deferred, but this rule prepares the application layer for RLS policies later.

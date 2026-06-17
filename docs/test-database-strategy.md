# Test Database Strategy

Status: Accepted
Sprint: Sprint 2

## MVP Strategy

Use two layers of tests:

```text
1. Schema/unit tests without a live database
2. Integration tests with Supabase/Postgres once DATABASE_URL is provided
```

## Sprint 2 Boundary

Sprint 2 defines the strategy and keeps automated tests ready, but does not require a live Supabase project.

## Required Future Tests

- tenant isolation for business-scoped queries
- membership lookup by `(business_id, user_id)`
- permission lookup through role mapping
- module activation by `(business_id, module_id)`
- invitation lifecycle status checks

## Environment

Integration tests require:

```text
DATABASE_URL
```

Do not use production database credentials for automated tests.

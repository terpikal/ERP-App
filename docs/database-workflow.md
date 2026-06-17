# Database Workflow

Status: Accepted
Sprint Task: S0-BE-01

## Tooling

- ORM: Drizzle ORM
- Migration: Drizzle Kit
- Database: Supabase PostgreSQL
- Package: `@erp/database`

## Package Location

```text
packages/database
```

## Commands

From repository root:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

From database workspace:

```bash
npm run db:generate -w @erp/database
npm run db:migrate -w @erp/database
npm run db:seed -w @erp/database
```

## Files

| File | Purpose |
| --- | --- |
| `packages/database/drizzle.config.ts` | Drizzle Kit config |
| `packages/database/src/schema/index.ts` | Schema export entry |
| `packages/database/src/index.ts` | Public package export |
| `packages/database/src/seed.ts` | Seed workflow entry |

## Environment

Drizzle reads:

```text
DATABASE_URL
```

For Supabase, use a Postgres connection string in `.env.local`.

## Sprint 0 Boundary

Sprint 0 wires the workflow only. Real Core schema tables are implemented in Sprint 2.

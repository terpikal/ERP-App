# Local Development

Status: Accepted
Sprint Task: S0-FND-04

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Supabase project credentials for backend-backed development

## Install

```bash
npm install
```

## Environment

Copy `.env.example` to `.env.local` and fill the values when Supabase integration starts.

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
```

For Sprint 0, these values may stay empty because the app scaffold is not connected to Supabase yet.

## Common Commands

```bash
npm run dev
npm run build
npm run lint
npm run format
npm run test
npm run typecheck
```

## Database Commands

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

Database commands are wired to `@erp/database`. Real migrations start after the Core schema task.

## Workspace Notes

- `smartclock-ai` is a Design System reference folder, not a Core App workspace.
- Core App source code lives under `apps/*` and `packages/*`.
- New packages should use the `@erp/*` namespace.
- Do not introduce another package manager without an ADR.

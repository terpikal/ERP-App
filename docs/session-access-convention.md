# Session Access Convention

## Purpose

Dokumen ini menetapkan cara Core App membaca session, menjaga boundary FE/BE, dan menghubungkan Supabase Auth dengan data internal `core_users`, `core_businesses`, dan `core_memberships`.

## Decisions

| Area | Decision |
|---|---|
| Auth provider | Supabase Auth |
| Session transport | Supabase SSR cookie session via `@supabase/ssr` |
| Server session read | `supabase.auth.getClaims()` through server client |
| Client session read | Only for interactive UI state when needed; authorization stays server-side |
| Internal user mapping | `auth.users.id` maps to `core_users.auth_user_id` |
| Business context | Resolved server-side from active `core_memberships` |
| Database writes | Server actions/services only, never browser client |
| Frontend public key | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; legacy anon key is fallback during transition |
| Secret keys | `SUPABASE_SERVICE_ROLE_KEY` must never be imported into client code |

## Request Flow

1. `apps/web/src/proxy.ts` refreshes Supabase cookies when Supabase public env exists.
2. Protected server routes call `requireAuthenticatedUser()`.
3. `requireAuthenticatedUser()` calls `getAuthenticatedUser()`.
4. `getAuthenticatedUser()` reads JWT claims and returns `{ authUserId, email }`.
5. Business-aware routes call `resolveActiveBusinessForAuthUser(authUserId)`.
6. If no active business exists, user is routed to `/business/setup`.
7. Business setup creates:
   - `core_users`
   - `core_businesses`
   - `core_memberships` with `active` status
   - `core_roles` owner role
   - `core_user_roles` owner assignment

## FE Rules

- Login/register pages may render without `DATABASE_URL`.
- Protected pages must redirect unauthenticated users to `/login`.
- No-business users must see `/business/setup`, not a blank app shell.
- Validation messages must appear near the affected field whenever possible.
- Visual/UI verification remains **Needs human review** unless browser verification is explicitly requested.

## BE Rules

- Never authorize from `user_metadata`.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client code.
- Use `authUserId` only as the bridge to `core_users.auth_user_id`.
- All business data access must be derived from membership and, later, permission checks.
- UI components must not access Drizzle directly; access goes through server actions/services.

## Environment

Required for full auth/business flow:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
DATABASE_URL=
```

Optional compatibility fallback:

```text
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Reserved for server-only future tasks:

```text
SUPABASE_SERVICE_ROLE_KEY=
```

## Sprint 3 Scope

Included:

- Register/login/logout actions.
- Session helper.
- Business setup action.
- Owner membership creation.
- Active business resolver.
- Login/register/business setup UI.
- No-business setup state.
- Validation helper tests.

Deferred:

- RLS policy design.
- Multi-business switching.
- Invite member flow.
- Full route guard matrix.
- Permission-based navigation.


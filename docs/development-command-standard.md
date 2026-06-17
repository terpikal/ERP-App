# Development Command Standard

Status: Accepted
Date: 2026-06-17
Sprint Task: S0-FND-01

## Decision

Gunakan `npm` sebagai package manager standar untuk Core App monorepo.

Alasan:

- Reference Design System `smartclock-ai` sudah memiliki `package-lock.json`.
- npm tersedia default bersama Node.js dan lebih rendah friksi untuk setup awal di Windows.
- npm workspaces cukup untuk struktur monorepo awal `apps/*` dan `packages/*`.
- Menghindari campuran lockfile baru sebelum struktur Core App stabil.

Catatan:

- `smartclock-ai` tetap dianggap sebagai reference Design System, bukan workspace utama Core App.
- Core App akan memiliki root `package.json` sendiri pada task berikutnya.
- Jangan menambahkan `pnpm-lock.yaml`, `yarn.lock`, atau `bun.lockb` untuk Core App tanpa ADR baru.

## Workspace Target

Struktur target untuk task berikutnya:

```text
C:\ERP-App
  apps/
    web/
  packages/
    core/
    database/
    design-system/
    modules/
      hris/
  docs/
  smartclock-ai/
```

`smartclock-ai` tetap berada di root sebagai referensi visual dan kode Design System. Komponen yang dipakai Core App nantinya diadopsi ke `packages/design-system`.

## Root Commands

Command standar yang nanti disediakan di root Core App:

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format
npm run test
npm run typecheck
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Workspace Commands

Command workspace mengikuti pola npm:

```bash
npm run dev -w apps/web
npm run build -w apps/web
npm run lint -w apps/web
npm run test -w apps/web
```

Package internal nantinya memakai nama scoped:

```text
@erp/core
@erp/database
@erp/design-system
@erp/module-hris
```

## Script Semantics

| Script | Meaning |
| --- | --- |
| `dev` | Menjalankan app web lokal. |
| `build` | Membuat production build untuk semua workspace penting. |
| `lint` | Menjalankan linting. |
| `format` | Menjalankan formatter. |
| `test` | Menjalankan automated tests. |
| `typecheck` | Menjalankan TypeScript check tanpa emit. |
| `db:generate` | Generate migration Drizzle. |
| `db:migrate` | Apply migration Drizzle. |
| `db:seed` | Seed data awal Core App. |

## Environment Convention

Nama file env standar:

```text
.env.example
.env.local
```

Variabel awal yang akan disediakan pada task env:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
```

## Human Review Status

Task `S0-FND-01` selesai dan sudah disetujui untuk lanjut.

Task berikutnya setelah disetujui:

```text
S0-FND-02: Setup monorepo folder apps/* dan packages/*
```

# ADR 0001: Core App Architecture Direction

Status: Proposed
Date: 2026-06-17

## Context

ERP All-in-One membutuhkan fondasi yang cukup cepat untuk MVP, tetapi tetap rapi untuk berkembang menjadi platform modular. Core App harus menangani auth, business/tenant, membership, role/permission, module registry, module activation, dashboard shell, dan guard akses modul.

Pada fase awal, kita juga membutuhkan cara untuk memvalidasi UI flow dengan cepat sebelum seluruh backend final tersedia.

## Decision

Gunakan arah arsitektur berikut untuk Core App:

```text
Application: Next.js
Architecture: Modular Monolith
Repository: Monorepo
Design System: Derived from smartclock-ai design system
Database target: Supabase PostgreSQL
Auth target: Supabase Auth
Early prototype storage: localStorage/mock adapter only
ORM: Drizzle ORM
Tenant isolation: business_id
Table strategy: Prefix per module/domain
Module loading: Internal module registry
Permission model: Granular permissions per module
Billing/subscription: Future core capability, not complex MVP scope
```

## Simple Explanation

### Modular Monolith

Modular monolith berarti ERP tetap menjadi satu aplikasi utama, tetapi kodenya dipisah per domain atau modul.

Analogi sederhana: satu gedung kantor, tetapi setiap fungsi punya ruangan sendiri. Ada ruang Core, HRIS, Finance, Inventory, dan modul lain. Semuanya masih dalam satu gedung dan satu sistem deployment, tetapi batas tanggung jawabnya jelas.

Pendekatan ini dipilih karena lebih sederhana daripada microservices untuk MVP, tetapi masih cukup rapi untuk scaling.

### Monorepo

Monorepo berarti semua bagian utama disimpan dalam satu repository.

Contoh struktur target:

```text
apps/web
packages/design-system
packages/core
packages/modules/hris
packages/modules/finance
packages/modules/inventory
```

Keuntungannya: Design System, Core App, dan modul bisnis bisa tetap sinkron tanpa perlu banyak repository terpisah di awal.

### localStorage First, Supabase Later

localStorage boleh dipakai hanya untuk prototype awal, misalnya:

- mock login sementara
- business dummy
- module activation dummy
- sidebar/dashboard flow
- locked state dan empty state

localStorage tidak boleh dianggap sebagai backend final karena tidak aman untuk auth, role/permission, multi-user, tenant isolation, dan audit trail.

Karena itu UI sebaiknya tidak langsung bergantung pada localStorage. Buat adapter data sejak awal:

```text
UI -> data adapter -> localStorage/mock
UI -> data adapter -> Supabase/Postgres
```

Saat backend siap, adapter dapat diganti tanpa merombak UI.

### Drizzle ORM

Drizzle adalah ORM, yaitu alat yang membantu aplikasi berinteraksi dengan database tanpa menulis SQL mentah di semua tempat.

Analogi sederhana: database adalah gudang, sedangkan ORM adalah petugas gudang yang membantu mengambil dan menyimpan barang dengan format yang lebih mudah dipakai oleh aplikasi.

Drizzle dipilih karena lebih ringan, eksplisit, dan dekat ke SQL. Untuk ERP modular, Drizzle menarik karena schema per modul bisa lebih mudah dikontrol dan tetap mudah dipisah berdasarkan domain.

Schema dan migration production mengikuti Drizzle ORM dan Drizzle Kit.

## Implementation Rules

- Core App tidak boleh mengetahui detail logic internal HRIS atau modul lain.
- Setiap data bisnis wajib tenant-aware melalui `business_id`.
- Setiap modul wajib mendaftarkan metadata, route, menu, permission, dan activation requirement.
- Design System dari `smartclock-ai` menjadi acuan UI utama.
- Komponen baru hanya dibuat jika Design System belum menyediakan kebutuhan tersebut.
- Komponen baru wajib reusable dan mengikuti style, token, spacing, typography, icon, state, dan behavior Design System.
- localStorage hanya boleh digunakan untuk prototype/mock adapter, bukan auth atau data produksi.
- Setelah satu task implementasi selesai, pekerjaan berhenti untuk human review sebelum lanjut ke task berikutnya.

## Consequences

### Positive

- MVP lebih cepat dibangun.
- Struktur masih mudah dipahami oleh tim kecil.
- Core dan modul bisa berkembang tanpa langsung masuk kompleksitas microservices.
- UI flow dapat divalidasi lebih awal memakai localStorage/mock adapter.
- Migrasi dari mock ke Supabase lebih terkendali jika adapter dibuat sejak awal.

### Trade-offs

- Perlu disiplin batas modul agar monolith tidak menjadi campur aduk.
- Perlu module contract yang jelas sebelum modul kedua dibuat.
- Schema dan migration production mengikuti Drizzle ORM dan Drizzle Kit.
- localStorage prototype bisa menipu jika dianggap sudah mewakili keamanan/backend nyata.

## Decision Status

| Decision | Status | Recommendation |
| --- | --- | --- |
| ORM final | Decided | Gunakan Drizzle ORM dan Drizzle Kit untuk schema, query, dan migration production. |
| Auth implementation detail | Accepted | Gunakan Supabase Auth; simpan mapping user di `core_users.auth_user_id`; role/permission tetap di table Core App. |
| RLS strategy | Deferred | Tentukan setelah schema tenant final dibuat dan query guard Core App selesai. |
| Module contract format | Accepted | Gunakan module contract v1 di ADR 0002: metadata, route prefix, permissions, navigation, dan activation requirements. |
| Mock adapter lifetime | Accepted | Gunakan localStorage/mock adapter hanya untuk prototype awal; migrasi ke Supabase adapter setelah schema Core App tersedia. |
| Billing/subscription MVP scope | Accepted | Billing adalah future core capability; MVP awal tidak mencakup payment, invoice otomatis, proration, atau subscription lifecycle kompleks. |

## References

- `docs/erp-all-in-one-architecture-draft.md`
- `docs/adr-0002-core-app-implementation-decisions.md`
- `docs/core-app-prd.md`
- `docs/core-app-implementation-plan.md`
- `docs/design-system.md`

# ADR 0002: Core App Implementation Decisions

Status: Accepted
Date: 2026-06-17

## Context

ADR 0001 sudah mengunci arah besar Core App: Next.js, Modular Monolith Monorepo, Supabase PostgreSQL, Supabase Auth, Drizzle ORM, Design System dari `smartclock-ai`, dan localStorage/mock adapter untuk validasi awal.

Dokumen ini mengunci keputusan detail yang sebelumnya masih belum jelas agar implementasi tidak berjalan dengan interpretasi berbeda-beda.

## Decisions

### 1. Auth and User Mapping

Gunakan Supabase Auth sebagai sumber identitas login.

Keputusan:

- `auth.users.id` dari Supabase menjadi nilai `core_users.auth_user_id`.
- `core_users.id` tetap id internal aplikasi.
- `core_users.email` disalin dari Supabase Auth untuk kebutuhan query dan tampilan.
- `core_users` tidak menyimpan password untuk MVP.
- Field `password_hash` hanya boleh dipakai jika nanti ada keputusan pindah ke custom auth.
- Role dan permission tidak dikelola Supabase Auth; semuanya dikelola di table Core App.

Flow register owner:

```text
1. User register melalui Supabase Auth.
2. Sistem membuat row `core_users`.
3. User mengisi setup business.
4. Sistem membuat `core_businesses`.
5. Sistem membuat `core_memberships` dengan role owner.
6. Owner mendapat akses default ke Core App dan module activation.
```

Flow invite member:

```text
1. Owner/admin membuat invitation untuk email member.
2. Member menerima invite dan login/register via Supabase Auth.
3. Sistem menghubungkan Supabase user ke `core_users`.
4. Sistem membuat/mengaktifkan `core_memberships`.
5. Permission member dihitung dari role dalam business tersebut.
```

### 2. Core Database Schema v1

Gunakan Drizzle ORM dan Drizzle Kit.

Core schema v1 minimal:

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

Keputusan table identity:

- Semua table memakai `id` internal aplikasi.
- Semua data business-scoped wajib punya `business_id`.
- Semua table operasional wajib punya `created_at` dan `updated_at`.
- Soft delete tidak wajib untuk MVP kecuali ada kebutuhan jelas.
- Audit log penuh belum masuk MVP.

### 3. Permission Model

Gunakan permission granular per business dan per module.

Keputusan:

- Role adalah kumpulan permission.
- User bisa punya role berbeda di business berbeda.
- Owner otomatis dianggap punya semua permission dalam business miliknya.
- Permission bisa dicek berdasarkan kombinasi `user_id`, `business_id`, `module_key`, dan `permission_key`.
- Direct user permission tidak masuk MVP; MVP hanya role-based permission.

Format permission:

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

### 4. Module Contract v1

Setiap modul wajib menyediakan contract standar.

Format konseptual:

```ts
export const moduleConfig = {
  key: "hris",
  name: "HRIS",
  description: "Human resource management",
  routePrefix: "/app/hris",
  icon: "Users",
  permissions: [],
  navigation: [],
  activationRequirements: [],
};
```

Keputusan:

- `key` harus unik dan stabil.
- `routePrefix` harus mengikuti `/app/{moduleKey}`.
- Menu sidebar berasal dari `navigation`.
- Permission modul berasal dari `permissions`.
- Core hanya membaca metadata modul; Core tidak boleh mengimpor business logic internal modul.
- HRIS menjadi template pertama untuk modul berikutnya.

### 5. Route Structure v1

Gunakan route utama berikut:

```text
/login
/register
/app
/app/modules
/app/settings/business
/app/settings/members
/app/settings/roles
/app/hris
```

Keputusan:

- `/app` adalah authenticated app shell.
- `/app/modules` adalah module registry dan activation page.
- `/app/settings/*` adalah Core App settings.
- `/app/{moduleKey}` adalah entry point modul aktif.
- Route guard wajib mengecek auth, business membership, module activation, dan permission.

### 6. localStorage Mock Boundary

localStorage hanya digunakan untuk prototype adapter di sprint awal.

Keputusan:

- localStorage boleh dipakai untuk mock session, selected business, activated modules dummy, dan UI state.
- localStorage tidak boleh menjadi sumber final untuk auth, role, permission, atau data business.
- Mock adapter harus punya interface yang sama dengan Supabase adapter.
- Mock adapter harus bisa diganti tanpa merombak UI.
- Setelah schema Core App dan Supabase adapter tersedia, localStorage mock hanya boleh dipakai untuk demo/dev fallback.

### 7. Billing and Subscription MVP Scope

Billing adalah future core capability, bukan fokus MVP awal.

Keputusan MVP:

- Tidak ada payment gateway.
- Tidak ada invoice otomatis.
- Tidak ada proration.
- Tidak ada subscription lifecycle kompleks.
- Boleh menyiapkan field sederhana untuk plan/status/trial jika dibutuhkan oleh UI.

Rekomendasi field minimal jika diperlukan:

```text
plan_key
subscription_status
trial_ends_at
```

### 8. Human Review Workflow

Secara default, implementasi berjalan satu task per siklus.

Setelah satu task selesai:

- status task menjadi `In Review`
- pekerjaan berhenti
- tunggu human review dan aba-aba lanjut
- jangan mulai task berikutnya sebelum user memberi cue eksplisit

Format laporan task:

```text
Task ID:
Status:
Changed files:
What changed:
Verification:
Manual QA:
Risks:
Next suggested task:
```

Cue lanjut yang valid:

```text
lanjut
lanjut task berikutnya
oke next
next task
```

Batch override:

Jika user secara eksplisit meminta menyelesaikan beberapa task atau satu sprint penuh, instruksi user tersebut mengalahkan aturan satu-task-per-siklus. Dalam mode ini, kerjakan task sesuai instruksi, update status task yang relevan, lalu berhenti setelah batch selesai untuk human review.

Contoh cue batch:

```text
selesaikan task di sprint 0
selesaikan sprint 0
kerjakan semua task sprint ini
lanjut saja sampai sprint ini selesai
```

## Consequences

- Implementasi Core App sekarang punya keputusan cukup jelas untuk memulai Sprint 0/Sprint 1.
- Backend final mengikuti Supabase Auth, Supabase PostgreSQL, Drizzle ORM, dan Drizzle Kit.
- UI awal boleh berjalan dengan mock/localStorage, tetapi wajib memakai adapter agar migrasi ke Supabase tidak merombak UI.
- Permission MVP tetap sederhana: role-based permission, tanpa direct user permission.
- Billing tidak mengganggu MVP awal.

## References

- `docs/adr-0001-core-app-architecture.md`
- `docs/erp-all-in-one-architecture-draft.md`
- `docs/core-app-prd.md`
- `docs/core-app-implementation-plan.md`

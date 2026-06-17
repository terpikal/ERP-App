# Permission Model

Status: In Review  
Sprint: Sprint 4  
Task: S4-ARC-01

## Goal

Permission model Core App memakai permission granular yang stabil, mudah di-seed, dan bisa dipakai linting/validation oleh module registry.

## Key Format

Format permission wajib:

```text
{module_key}.{resource_key}.{action}
```

Contoh:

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
hris.employee.update
```

Aturan:

- Permission key selalu lowercase.
- Permission key selalu tiga segmen.
- Segment separator selalu titik (`.`).
- `module_key` harus sama dengan key module registry.
- `resource_key` adalah domain/resource di dalam modul.
- `action` harus berasal dari action vocabulary yang disetujui.
- Hindari permission berbasis UI seperti `button.show`; gunakan capability bisnis seperti `module.activate`.

## Action Vocabulary

Action yang disetujui untuk MVP:

| Action | Kapan Dipakai |
|---|---|
| `read` | Melihat data/list/detail |
| `create` | Membuat data baru |
| `update` | Mengubah data |
| `delete` | Menghapus data |
| `manage` | Akses administrasi penuh atas resource tertentu |
| `invite` | Mengundang user/member |
| `activate` | Mengaktifkan module/capability |
| `deactivate` | Menonaktifkan module/capability |
| `approve` | Menyetujui request/workflow |
| `reject` | Menolak request/workflow |
| `export` | Export data |
| `import` | Import data |

Jika module membutuhkan action baru, action harus ditambahkan dulu ke `packages/core/src/permission-contract.ts` dan dokumen ini.

## Module Grouping

`core_permissions.module_key` harus sama dengan segment pertama permission key.

Contoh:

| Permission Key | module_key | Group |
|---|---|---|
| `core.business.read` | `core` | Core App settings |
| `core.module.activate` | `core` | Module activation |
| `hris.employee.read` | `hris` | HRIS employee |

Grouping ini dipakai untuk:

- seed `core_permissions`
- module registry validation
- dashboard/module permission summary
- role editor
- route guard
- navigation filtering

## Core Permission Baseline

Baseline permission Core App:

```text
core.business.read
core.business.update
core.member.read
core.member.invite
core.member.manage
core.role.read
core.role.manage
core.module.read
core.module.activate
core.module.deactivate
```

Owner dianggap punya semua permission dalam business miliknya, tetapi permission tetap harus tersedia di seed agar role/admin/member bisa dikonfigurasi.

## Module Permission Contract

Setiap module registry wajib menyediakan `permissions`.

Contoh:

```ts
export const hrisModule = {
  key: "hris",
  permissions: [
    "hris.employee.read",
    "hris.employee.create",
    "hris.employee.update"
  ]
};
```

Validation:

- Semua permission harus lolos `isPermissionKey`.
- Segment pertama harus sama dengan `module.key`.
- Tidak boleh ada duplicate permission key.
- Menu navigation yang membutuhkan akses harus menunjuk permission yang ada di `permissions`.

## Data Model Mapping

Table:

```text
core_permissions
```

Mapping:

| Column | Source |
|---|---|
| `key` | full permission key, e.g. `hris.employee.read` |
| `module_key` | first segment, e.g. `hris` |
| `name` | display label for role editor |
| `description` | optional business explanation |

Role relation:

```text
core_roles -> core_role_permissions -> core_permissions
```

Direct user permission tidak masuk MVP.

## Guard Rules

Guard wajib mengecek:

1. User sudah login.
2. User punya active membership di `business_id`.
3. Module aktif untuk business jika permission bukan module `core`.
4. User punya permission dari role membership.
5. Owner dapat short-circuit sebagai allowed untuk business miliknya.

## Source of Truth

- Type/helper: `packages/core/src/permission-contract.ts`
- Module contract: `packages/core/src/module-contract.ts`
- DB table: `packages/database/src/schema/core.ts`
- Implementation plan: `docs/core-app-implementation-plan.md`


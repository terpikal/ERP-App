# Module Contract

Status: In Review  
Sprint: Sprint 4  
Task: S4-ARC-02

## Goal

Module contract adalah kontrak standar agar setiap module ERP bisa didaftarkan, diaktifkan, diberi permission, dan muncul di navigation shell tanpa Core App mengetahui business logic internal module tersebut.

## Source of Truth

Type/helper:

```text
packages/core/src/module-contract.ts
```

Contoh module:

```text
packages/modules/hris/src/module.config.ts
```

## Required Shape

Setiap module wajib menyediakan:

```ts
export const moduleConfig = {
  key: "hris",
  name: "HRIS",
  description: "Human resource management module",
  routePrefix: "/app/hris",
  icon: "Users",
  permissions: ["hris.employee.read"],
  navigation: [],
  routes: [],
  activationRequirements: []
} satisfies ModuleContract;
```

## Field Rules

| Field | Rule |
|---|---|
| `key` | Lowercase kebab-case, unik, stabil, dan sama dengan module package key |
| `name` | Display name module |
| `description` | Deskripsi singkat untuk dashboard/module list |
| `routePrefix` | Wajib `/app/{moduleKey}` |
| `icon` | Nama icon dari design system/icon registry |
| `permissions` | Permission key milik module tersebut |
| `navigation` | Menu/sidebar item module |
| `routes` | Route metadata untuk guard dan navigation generation |
| `activationRequirements` | Requirement aktivasi seperti plan/billing/dependency module |

## Permission Rules

- Semua permission wajib mengikuti `docs/permission-model.md`.
- Segment pertama permission wajib sama dengan `module.key`.
- Tidak boleh duplicate permission.
- Navigation dan route hanya boleh memakai permission yang terdaftar di `permissions`.

## Navigation Rules

Navigation item wajib:

```ts
{
  id: "hris.employees",
  label: "Employees",
  path: "/app/hris/employees",
  icon: "Users",
  permission: "hris.employee.read"
}
```

Rules:

- `id` harus stabil.
- `path` harus dimulai dari `routePrefix`.
- `permission` optional, tetapi jika ada harus tercatat di `permissions`.
- `children` boleh dipakai untuk menu bertingkat.
- Navigation generation di Sprint 5 akan memfilter item berdasarkan permission.

## Validation

`validateModuleContract()` wajib dipakai oleh module registry loader sebelum module disimpan/di-seed.

Validasi minimal:

- `key` lowercase kebab-case.
- `routePrefix` sama dengan `/app/{key}`.
- Permission key valid.
- Permission module segment sama dengan `key`.
- Tidak ada duplicate permission.
- Navigation path dimulai dari `routePrefix`.
- Navigation permission terdaftar.
- Route metadata path dimulai dari `routePrefix`.
- Route metadata module key sama dengan `key`.

## Deferred

- Module dependency graph.
- Billing requirement detail.
- Remote module loading.
- Microservice/module isolation.


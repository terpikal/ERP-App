# Core App Implementation Plan

## 1. Ringkasan

Dokumen ini menerjemahkan `docs/core-app-prd.md` menjadi implementation plan yang dibagi berdasarkan empat workstream:

- **Foundation**: setup project, tooling, environment, struktur dasar, dokumentasi kerja.
- **Architecture**: struktur modular monolith, module contract, app shell contract, boundary antar package.
- **Design (FE)**: implementasi frontend sesuai design system dari `smartclock-ai`, UI shell, forms, tables, states, dan visual QA.
- **Logic (BE)**: auth, tenant, membership, role/permission, module registry, module activation, guards, data access.

Frontend yang mengikuti design system mulai dikerjakan sejak **Sprint 1 sebagai UI foundation**, lalu menjadi fokus besar pada **Sprint 4 dan Sprint 5** saat app shell, dashboard, module list, dan state UI dibangun.

## 2. Workstream Definition

### Foundation

Mempersiapkan proyek agar development bisa berjalan stabil. Output berupa repository structure, command, environment, migration workflow, seed workflow, dan testing baseline.

### Architecture

Menentukan bentuk sistem dan kontrak internal. Output berupa folder/package boundary, module contract, route convention, permission contract, app shell contract, dan data access convention.

### Design (FE)

Menerjemahkan design system `smartclock-ai` ke Core App. Output berupa shared UI primitives, layout shell, dashboard, form pattern, table pattern, empty/locked state, dan route UI.

### Logic (BE)

Membangun business logic Core App. Output berupa database schema, services, repositories, permission checker, module activation, route guard, dan tests.

## 3. Sprint Overview

| Sprint | Focus | Workstream Dominan | Outcome |
|---|---|---|---|
| Sprint 0 | Project and Technical Foundation | Foundation, Architecture | Monorepo/app baseline siap |
| Sprint 1 | UI and Design System Foundation | Design (FE), Foundation | FE memakai seed `smartclock-ai` tanpa redesign |
| Sprint 2 | Core Data Architecture | Architecture, Logic (BE) | Schema core dan boundary service/repository siap |
| Sprint 3 | Auth, Business, Membership | Logic (BE), Design (FE) | User dapat register/login dan membuat business |
| Sprint 4 | Permission and Module Architecture | Architecture, Logic (BE) | Role/permission dan module registry siap |
| Sprint 5 | Core App Shell and Dashboard | Design (FE), Architecture | App shell, dashboard, module selector, sidebar dinamis |
| Sprint 6 | Module Activation Vertical Slice | Logic (BE), Design (FE) | HRIS dapat diaktifkan dan dibuka sebagai placeholder |
| Sprint 7 | Guards, Locked States, Member MVP | Logic (BE), Design (FE) | Guard lengkap, member management dasar |
| Sprint 8 | QA, Hardening, Documentation | Foundation, Architecture, FE, BE | MVP siap jadi fondasi HRIS |

## 4. Sprint Progress Tracker

Gunakan tabel ini untuk memantau posisi implementasi. Update status setiap selesai planning, mulai development, selesai coding, selesai review, atau saat ada blocker.

### Execution Rule: One Task at a Time

Implementasi Core App harus dikerjakan **satu task dalam satu waktu** secara default.

Aturan wajib:

- Setelah satu task selesai dikerjakan, status task diubah menjadi `In Review`.
- Agent berhenti setelah menyelesaikan task tersebut.
- Agent harus melaporkan:
  - task ID
  - file yang berubah
  - ringkasan perubahan
  - verifikasi yang dilakukan
  - manual QA checklist
  - risiko/asumsi
- Task berikutnya tidak boleh dimulai sebelum human review selesai.
- Lanjut hanya setelah user memberi aba-aba eksplisit seperti:
  - `lanjut`
  - `lanjut task berikutnya`
  - `oke next`
  - `next task`
- Jika human review meminta revisi, revisi tersebut tetap dianggap bagian dari task yang sama sampai disetujui.
- Jika task menyentuh UI, visual/UI verification tetap ditandai `Needs human review` kecuali user secara eksplisit meminta browser verification.

Status flow yang dipakai:

```text
Not Started -> Ready -> In Progress -> In Review -> Done
```

Jika ada blocker:

```text
In Progress -> Blocked
```

Task hanya boleh menjadi `Done` setelah human review menyetujui hasilnya atau user memberi konfirmasi bahwa task tersebut selesai.

Batch override:

- Jika user secara eksplisit meminta menyelesaikan beberapa task atau satu sprint penuh, ikuti instruksi tersebut dan jangan berhenti setelah satu task.
- Contoh: `selesaikan task di sprint 0`, `selesaikan sprint 0`, `kerjakan semua task sprint ini`, `lanjut saja sampai sprint ini selesai`.
- Dalam batch mode, update semua status task yang terdampak dan berhenti setelah batch selesai untuk human review.

### Status Legend

| Status | Arti | Kapan Dipakai |
|---|---|---|
| Not Started | Belum dikerjakan | Sprint/task belum masuk eksekusi |
| Ready | Siap dikerjakan | Scope, dependency, dan acceptance criteria sudah jelas |
| In Progress | Sedang dikerjakan | Coding/design/schema/test sedang berjalan |
| Blocked | Terhambat | Butuh keputusan, dependency, credential, environment, atau input eksternal |
| In Review | Menunggu review | Implementasi selesai dan perlu review teknis/produk/visual |
| Done | Selesai | Acceptance criteria terpenuhi dan dokumentasi/test relevan sudah diperbarui |
| Deferred | Ditunda | Sengaja dikeluarkan dari scope sprint berjalan |

### Overall Sprint Status

| Sprint | Foundation | Architecture | Design (FE) | Logic (BE) | Overall Status | Progress | Dependency | Notes |
|---|---|---|---|---|---|---:|---|---|
| Sprint 0: Project and Technical Foundation | Done | Done | Done | Done | Done | 100% | Complete | Foundation, architecture, FE map, dan BE workflow selesai |
| Sprint 1: UI and Design System Foundation | Done | Done | Done | Not Started | Done | 100% | Complete | DS package, token, primitive, wrapper, dan usage docs selesai |
| Sprint 2: Core Data Architecture | Done | Done | Done | Done | Done | 100% | Complete | Core schema, migration, tenant rule, repository/service pattern selesai |
| Sprint 3: Auth, Business, Membership | In Review | In Review | In Review | In Review | In Review | 100% | Sprint 1, Sprint 2 complete | Semua task Sprint 3 selesai coding dan menunggu human review |
| Sprint 4: Permission and Module Architecture | Ready | In Review | In Review | In Review | In Review | 100% | Sprint 2 complete, Sprint 3 complete | Semua task Sprint 4 selesai coding/docs dan menunggu human review |
| Sprint 5: Core App Shell and Dashboard | Not Started | Not Started | Not Started | Not Started | Not Started | 0% | Sprint 1, Sprint 4 | FE utama app shell dan dashboard |
| Sprint 6: Module Activation Vertical Slice | Not Started | Not Started | Not Started | Not Started | Not Started | 0% | Sprint 4, Sprint 5 | HRIS placeholder activation slice |
| Sprint 7: Guards, Locked States, Member MVP | Not Started | Not Started | Not Started | Not Started | Not Started | 0% | Sprint 3, Sprint 6 | Guard lengkap dan member MVP |
| Sprint 8: QA, Hardening, Documentation | Not Started | Not Started | Not Started | Not Started | Not Started | 0% | Sprint 0-7 | Final hardening dan docs |

### Current Planning Status

| Artifact | Status | Location | Notes |
|---|---|---|---|
| Architecture Draft | Done | `erp-all-in-one-architecture-draft.md` | Draft awal arsitektur tersedia |
| Core App PRD | Done | `docs/core-app-prd.md` | Scope produk Core App sudah ditulis |
| Core App Implementation Plan | In Review | `docs/core-app-implementation-plan.md` | Sedang disesuaikan untuk tracking sprint |
| Design System Documentation | Done | `docs/design-system.md` | Berdasarkan halaman design system `smartclock-ai` |
| Design System Package Docs | Done | `docs/design-system-package.md` | S1-DOC-01 selesai |
| Module Contract | In Review | `docs/module-contract.md` | S4-ARC-02 selesai coding/docs dan menunggu human review |
| Database Schema Docs | Done | `docs/database-schema.md` | S2-BE-01 dan S2-BE-02 selesai |
| Data Access Pattern Docs | Done | `docs/data-access-pattern.md` | S2-ARC-01 selesai |
| Tenant-Aware Rule Docs | Done | `docs/tenant-aware-rule.md` | S2-ARC-02 selesai |
| Test Database Strategy | Done | `docs/test-database-strategy.md` | S2-FND-02 selesai |
| Permission Model Docs | In Review | `docs/permission-model.md` | S4-ARC-01 selesai coding/docs dan menunggu human review |
| Development Command Standard | Done | `docs/development-command-standard.md` | S0-FND-01 disetujui dan selesai |
| Local Development Docs | Done | `docs/local-development.md` | S0-FND-04 selesai |
| Package Boundaries | Done | `docs/package-boundaries.md` | S0-ARC-01 selesai |
| Database Naming Convention | Done | `docs/database-conventions.md` | S0-ARC-02 selesai |
| Design System Adoption Map | Done | `docs/design-system-adoption-map.md` | S0-FE-01 selesai |
| Database Workflow | Done | `docs/database-workflow.md` | S0-BE-01 selesai |
| HRIS Module Planning | Deferred | `docs/hris-module-planning.md` | Dikerjakan setelah Core App scope firm |

### Task Status Template

Gunakan format berikut jika ingin menambah tracking per task di bawah masing-masing sprint:

| Task | Workstream | Status | Owner | Dependency | Notes |
|---|---|---|---|---|---|
| Example task | Foundation | Not Started | TBD | TBD | Replace with real task |

### Task Tracking Legend

Task ID memakai format:

```text
S{sprint-number}-{workstream-code}-{sequence}
```

Contoh:

```text
S1-FE-03
```

Artinya Sprint 1, Design (FE), task nomor 03.

| Code | Workstream | Arti |
|---|---|---|
| FND | Foundation | Setup project, command, environment, testing baseline, documentation workflow |
| ARC | Architecture | Struktur package, contract, convention, boundary, dependency map |
| FE | Design (FE) | UI, layout, design system, page, form, table, state, visual QA |
| BE | Logic (BE) | Schema, service, repository, auth, permission, activation, guard, tests |
| DOC | Documentation | Dokumen teknis, PRD update, usage guide, module contract |
| QA | Quality Assurance | Test, review, hardening, regression, visual review checklist |

Priority legend:

| Priority | Arti |
|---|---|
| Must | Wajib untuk MVP/Core App vertical slice |
| Should | Penting, tetapi bisa mengikuti setelah Must selesai |
| Could | Opsional jika waktu cukup |
| Deferred | Sengaja ditunda ke fase berikutnya |

Task status legend:

| Status | Arti |
|---|---|
| Not Started | Belum mulai |
| Ready | Siap dikerjakan |
| In Progress | Sedang dikerjakan |
| Blocked | Terhambat dependency atau keputusan |
| In Review | Sudah dikerjakan dan menunggu review |
| Done | Selesai dan memenuhi acceptance criteria |
| Deferred | Ditunda dari scope saat ini |

### Sprint Task Breakdown

Tabel ini adalah backlog ringkas per sprint. Detail naratif tetap ada di bagian sprint masing-masing.

#### Sprint 0: Project and Technical Foundation

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S0-FND-01 | Foundation | Tentukan package manager dan command standar | Must | Done | None | `docs/development-command-standard.md` |
| S0-FND-02 | Foundation | Setup monorepo folder `apps/*` dan `packages/*` | Must | Done | S0-FND-01 | Root `package.json`, `apps/web`, `packages/*` |
| S0-FND-03 | Foundation | Setup TypeScript, lint, format, test command | Must | Done | S0-FND-02 | Root configs and workspace scripts |
| S0-FND-04 | Foundation | Setup `.env.example` dan local development README | Must | Done | S0-FND-02 | `.env.example`, `docs/local-development.md` |
| S0-ARC-01 | Architecture | Tetapkan package ownership dan import convention | Must | Done | S0-FND-02 | `docs/package-boundaries.md` |
| S0-ARC-02 | Architecture | Tetapkan database naming convention `core_*` dan module prefix | Must | Done | DB decision | `docs/database-conventions.md` |
| S0-FE-01 | Design (FE) | Mapping komponen DS `smartclock-ai` yang akan diadopsi | Must | Done | `docs/design-system.md` | `docs/design-system-adoption-map.md` |
| S0-BE-01 | Logic (BE) | Setup database client, migration, dan seed workflow | Must | Done | DB decision | `packages/database`, `docs/database-workflow.md` |

#### Sprint 1: UI and Design System Foundation

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S1-FND-01 | Foundation | Tetapkan `smartclock-ai` sebagai source of truth DS | Must | Done | Firm design system | DS source decision |
| S1-ARC-01 | Architecture | Tentukan struktur `packages/ui` dan component layer | Must | Done | S0-ARC-01 | `packages/design-system`, `docs/design-system-package.md` |
| S1-FE-01 | Design (FE) | Port/adapt visual tokens Inter, HSL variables, radius, motion | Must | Done | S1-ARC-01 | `packages/design-system/src/styles.css`, `tailwind.preset.ts` |
| S1-FE-02 | Design (FE) | Port/adapt primitive shadcn/Radix components | Must | Done | S1-FE-01 | `packages/design-system/src/components/ui` |
| S1-FE-03 | Design (FE) | Port/adapt DS wrappers: AppShell, Sidebar, StatCard, Dialog, EmptyState | Must | Done | S1-FE-02 | `packages/design-system/src/components/ds` |
| S1-FE-04 | Design (FE) | Port/adapt forms: SearchInput, SelectField, DatePicker, FilterBar, FileUpload | Must | Done | S1-FE-02 | `packages/design-system/src/components/ds/forms` |
| S1-FE-05 | Design (FE) | Port/adapt DataTable, StatusBadge, AlertBanner, SkeletonLoader | Must | Done | S1-FE-02 | tables and feedback components |
| S1-DOC-01 | Documentation | Update component inventory dan usage rules bila ada perubahan | Should | Done | S1-FE-03 | `docs/design-system-package.md` |

#### Sprint 2: Core Data Architecture

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S2-FND-01 | Foundation | Setup migration untuk core schema | Must | Done | S0-BE-01 | `packages/database/drizzle/0000_flimsy_kronos.sql` |
| S2-FND-02 | Foundation | Setup test database strategy | Must | Done | S2-FND-01 | `docs/test-database-strategy.md` |
| S2-ARC-01 | Architecture | Tentukan repository/service pattern | Must | Done | S0-ARC-01 | `docs/data-access-pattern.md`, `@erp/core` contracts |
| S2-ARC-02 | Architecture | Tetapkan tenant-aware rule wajib `business_id` | Must | Done | S2-ARC-01 | `docs/tenant-aware-rule.md`, `TenantContext` |
| S2-BE-01 | Logic (BE) | Buat schema `core_users`, `core_businesses`, `core_business_members` | Must | Done | S2-FND-01 | `core_users`, `core_businesses`, `core_memberships` |
| S2-BE-02 | Logic (BE) | Buat schema role, permission, module, business module | Must | Done | S2-FND-01 | access/module tables in Drizzle schema |
| S2-BE-03 | Logic (BE) | Buat repository/service placeholder untuk core entities | Must | Done | S2-ARC-01 | `packages/core/src/*` contracts |
| S2-FE-01 | Design (FE) | Buat primitive loading, error, empty layout untuk data state | Should | Done | S1-FE-03 | `DataState` DS component |

#### Sprint 3: Auth, Business, Membership

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S3-BE-01 | Logic (BE) | Implement register, login, logout, session handling | Must | In Review | S2-BE-01, Auth decision | Supabase SSR auth actions and session helper |
| S3-BE-02 | Logic (BE) | Implement create business dan owner membership otomatis | Must | In Review | S2-BE-01 | Business setup service creates user, business, owner membership, owner role |
| S3-BE-03 | Logic (BE) | Implement active business resolver dan membership lookup | Must | In Review | S3-BE-02 | Active business resolver by auth user |
| S3-FE-01 | Design (FE) | Implement login/register UI memakai DS | Must | In Review | S1-FE-03, S3-BE-01 | `/login` and `/register` pages using DS primitives |
| S3-FE-02 | Design (FE) | Implement business setup UI memakai DS form pattern | Must | In Review | S1-FE-04, S3-BE-02 | `/business/setup` page using DS form/card/select pattern |
| S3-FE-03 | Design (FE) | Implement no-business state dan validation error UI | Must | In Review | S3-FE-02 | `/business/setup` no-business alert and field-level validation error |
| S3-ARC-01 | Architecture | Tetapkan session access convention FE/BE | Must | In Review | Auth decision | `docs/session-access-convention.md` |
| S3-QA-01 | QA | Tambahkan tests register/login/business setup | Must | In Review | S3-BE-01, S3-BE-02 | Auth and business setup validation tests |

#### Sprint 4: Permission and Module Architecture

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S4-ARC-01 | Architecture | Definisikan permission key format dan grouping per module | Must | In Review | S2-BE-02 | `docs/permission-model.md`, `packages/core/src/permission-contract.ts` |
| S4-ARC-02 | Architecture | Definisikan module config contract | Must | In Review | S4-ARC-01 | `docs/module-contract.md`, `validateModuleContract` |
| S4-ARC-03 | Architecture | Definisikan route metadata contract | Must | In Review | S4-ARC-01 | `docs/route-metadata-contract.md`, `RouteMetadata` |
| S4-BE-01 | Logic (BE) | Implement `hasPermission(userId, businessId, permissionKey)` | Must | In Review | S2-BE-02 | `apps/web/src/features/access/permission-service.ts` |
| S4-BE-02 | Logic (BE) | Implement default owner/admin/member role dan assignment | Must | In Review | S4-BE-01 | `packages/core/src/default-roles.ts`, `apps/web/src/features/access/default-roles.ts` |
| S4-BE-03 | Logic (BE) | Implement module registry loader dan HRIS placeholder config | Must | In Review | S4-ARC-02 | `packages/core/src/module-registry.ts`, `apps/web/src/features/modules/registry.ts` |
| S4-BE-04 | Logic (BE) | Seed `core_modules` dan module permissions dari registry | Must | In Review | S4-BE-03 | `packages/core/src/module-seed.ts`, `packages/database/src/seed.ts` |
| S4-FE-01 | Design (FE) | Implement module list UI basic dan permission denied state | Must | In Review | S1-FE-03, S4-BE-03 | `/app/modules`, `PermissionDeniedState` |

#### Sprint 5: Core App Shell and Dashboard

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S5-FE-01 | Design (FE) | Implement AppShell: IconRail, GroupedSidebar, topbar, content area | Must | Not Started | S1-FE-03 | App shell |
| S5-FE-02 | Design (FE) | Implement dashboard UI dengan business identity dan module cards | Must | Not Started | S5-FE-01 | Dashboard page |
| S5-FE-03 | Design (FE) | Implement module selector/rail dan dynamic sidebar | Must | Not Started | S4-BE-03, S5-FE-01 | Navigation UI |
| S5-FE-04 | Design (FE) | Implement module list table/list, empty state, skeleton state | Must | Not Started | S1-FE-05 | Dashboard states |
| S5-ARC-01 | Architecture | Hubungkan AppShell dengan active business, active module, permission | Must | Not Started | S3-BE-03, S4-BE-01 | Shell data contract |
| S5-ARC-02 | Architecture | Tentukan navigation generation contract | Must | Not Started | S4-ARC-02 | Navigation contract |
| S5-BE-01 | Logic (BE) | Buat dashboard data service | Must | Not Started | S3-BE-03, S4-BE-03 | Dashboard service |
| S5-BE-02 | Logic (BE) | Buat navigation data service | Must | Not Started | S5-ARC-02 | Navigation service |

#### Sprint 6: Module Activation Vertical Slice

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S6-BE-01 | Logic (BE) | Implement `core_business_modules` dan activation service | Must | Not Started | S2-BE-02, S4-BE-03 | Activation logic |
| S6-BE-02 | Logic (BE) | Implement module status active/inactive/trial/expired/disabled | Must | Not Started | S6-BE-01 | Module status logic |
| S6-BE-03 | Logic (BE) | Implement `isModuleActive` dan duplicate activation prevention | Must | Not Started | S6-BE-01 | Activation guard helper |
| S6-FE-01 | Design (FE) | Implement module activation UI dan status badge | Must | Not Started | S1-FE-05, S6-BE-01 | Activation UI |
| S6-FE-02 | Design (FE) | Implement module activation dialog/form | Must | Not Started | S1-FE-04, S6-BE-01 | Activation form |
| S6-FE-03 | Design (FE) | Implement HRIS placeholder page dan module inactive state | Must | Not Started | S5-FE-01, S6-BE-03 | HRIS placeholder |
| S6-ARC-01 | Architecture | Finalisasi module route prefix dan activation guard contract | Must | Not Started | S4-ARC-02 | Module route standard |
| S6-QA-01 | QA | Tambahkan tests module activation | Must | Not Started | S6-BE-01 | Activation tests |

#### Sprint 7: Guards, Locked States, Member MVP

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S7-BE-01 | Logic (BE) | Implement auth, business, membership, module, permission guards | Must | Not Started | S3-BE-03, S4-BE-01, S6-BE-03 | Guard stack |
| S7-BE-02 | Logic (BE) | Implement member list, invite, role assignment, status update | Must | Not Started | S3-BE-03, S4-BE-02 | Member services |
| S7-BE-03 | Logic (BE) | Implement disable/remove member | Should | Not Started | S7-BE-02 | Member lifecycle |
| S7-FE-01 | Design (FE) | Implement locked state variants | Must | Not Started | S1-FE-05, S7-BE-01 | Locked state UI |
| S7-FE-02 | Design (FE) | Implement member list page dan invite form | Must | Not Started | S1-FE-04, S7-BE-02 | Member UI |
| S7-FE-03 | Design (FE) | Implement role selector, member status badges, member empty state | Must | Not Started | S7-FE-02 | Member states |
| S7-ARC-01 | Architecture | Finalisasi guard response mapping dan member permission rules | Must | Not Started | S7-BE-01 | Guard/member contract |
| S7-QA-01 | QA | Tambahkan tests guard dan member management | Must | Not Started | S7-BE-01, S7-BE-02 | Guard/member tests |

#### Sprint 8: QA, Hardening, Documentation

| Task ID | Workstream | Task | Priority | Status | Dependency | Output |
|---|---|---|---|---|---|---|
| S8-FND-01 | Foundation | Audit local development docs, `.env.example`, seed, migration command | Must | Not Started | Sprint 0-7 | Dev readiness |
| S8-ARC-01 | Architecture | Tulis `docs/module-contract.md` | Must | Not Started | S4-ARC-02 | Module contract docs |
| S8-ARC-02 | Architecture | Tulis `docs/database-schema.md` dan `docs/permission-model.md` | Must | Not Started | S2, S4 | Technical docs |
| S8-FE-01 | Design (FE) | Audit konsistensi UI terhadap design system | Must | Not Started | S1, S5-S7 | FE audit notes |
| S8-FE-02 | Design (FE) | Audit responsive, loading, error, empty, locked states | Must | Not Started | S5-S7 | State QA |
| S8-BE-01 | Logic (BE) | Audit semua service/repository untuk `business_id` | Must | Not Started | S2-S7 | Tenant isolation audit |
| S8-QA-01 | QA | Tambahkan tenant isolation, permission guard, module activation tests | Must | Not Started | S2-S7 | Core test suite |
| S8-QA-02 | QA | Final review acceptance criteria PRD | Must | Not Started | All MVP tasks | MVP readiness checklist |

## 5. Sprint 0: Project and Technical Foundation

### Goal

Membuat baseline proyek yang bisa dijalankan, dites, dan dikembangkan secara modular.

### Foundation Tasks

- Tentukan package manager dan command standar.
- Setup monorepo structure:
  - `apps/web`
  - `apps/api` atau route/API layer sesuai framework
  - `packages/ui`
  - `packages/core`
  - `packages/modules`
  - `packages/database`
  - `packages/shared`
- Setup TypeScript.
- Setup linting dan formatting.
- Setup `.env.example`.
- Setup local development command.
- Setup test command.
- Setup README local development.

### Architecture Tasks

- Tetapkan modular monolith sebagai baseline.
- Tetapkan package ownership:
  - `packages/core` untuk auth, business, membership, modules, permissions.
  - `packages/modules` untuk HRIS dan future modules.
  - `packages/ui` untuk design system/adaptasi UI.
  - `packages/database` untuk schema/migration/seed.
- Tentukan convention import antar package.
- Tentukan naming convention database:
  - `core_*` untuk core tables.
  - `hris_*`, `finance_*`, dan prefix lain untuk module tables.

### Design (FE) Tasks

- Tentukan cara mengambil design system dari `smartclock-ai`:
  - copy selected components,
  - package extraction,
  - atau reference implementation.
- Buat daftar komponen FE yang harus tersedia untuk Core App MVP.
- Belum membangun halaman final, hanya mapping design source.

### Logic (BE) Tasks

- Setup database client.
- Setup migration workflow.
- Setup seed workflow.
- Buat placeholder migration.

### Deliverables

- Project baseline berjalan.
- Struktur folder disepakati.
- Development commands tersedia.
- Migration/seed/test workflow tersedia.

### Acceptance Criteria

- App dapat dijalankan lokal.
- Test command tersedia.
- Lint/format command tersedia.
- Struktur package mendukung pembagian core/module/ui/database.

## 6. Sprint 1: UI and Design System Foundation

### Goal

Membuat fondasi frontend yang mengikuti design system `smartclock-ai` tanpa merombak identitas visual yang sudah dibangun.

### Foundation Tasks

- Tentukan source of truth design system:
  - `C:\ERP-App\smartclock-ai\src\pages\design-system`
  - `C:\ERP-App\smartclock-ai\src\components\ds`
  - `C:\ERP-App\smartclock-ai\src\components\ui`
  - `C:\ERP-App\smartclock-ai\src\index.css`
  - `C:\ERP-App\smartclock-ai\tailwind.config.ts`
- Dokumentasikan bahwa design system tidak boleh di-redesign saat diadopsi.

### Architecture Tasks

- Tentukan struktur `packages/ui`.
- Tentukan layer:
  - primitive components dari shadcn/Radix
  - DS wrappers dari `components/ds`
  - app-specific components untuk Core App
- Tentukan component export convention.

### Design (FE) Tasks

- Port/adapt token visual:
  - Inter 400-900
  - semantic HSL variables
  - radius `0.75rem`
  - primary/secondary/muted/accent/success/warning/destructive
  - dark mode tokens jika dibutuhkan
- Port/adapt UI primitives:
  - Button
  - Input
  - Select
  - Card
  - Badge
  - Dialog
  - Table
  - Tabs
  - Tooltip
  - Skeleton
  - Sidebar
- Port/adapt DS wrappers:
  - AppShell
  - Brand
  - IconRail
  - GroupedSidebar
  - SidebarMenuItem
  - StatCard
  - ActionButton
  - SearchInput
  - StandardDialog
  - ConfirmDialog
  - EmptyState
  - FilterBar
  - DatePicker
  - DateRangePicker
  - TimePicker
- Buat Core App UI preview route internal jika dibutuhkan.

### Logic (BE) Tasks

- Tidak ada logic utama selain memastikan app dapat render UI package.

### Deliverables

- `packages/ui` atau lokasi UI setara tersedia.
- Token dan komponen dasar tersedia.
- Core App bisa memakai komponen dari design system.
- Daftar komponen official tercatat.

### Acceptance Criteria

- Button, Card, Form, Table, Dialog, Sidebar, dan EmptyState tersedia untuk dipakai di Core App.
- Visual masih mengikuti `smartclock-ai`.
- Tidak ada native browser dropdown untuk select utama jika shadcn/Radix Select tersedia.
- Visual/UI verification: Needs human review.

## 7. Sprint 2: Core Data Architecture

### Goal

Membangun schema dan data boundary Core App sebelum fitur bisnis dikerjakan.

### Foundation Tasks

- Setup migration untuk core schema.
- Setup seed baseline.
- Setup test database strategy.

### Architecture Tasks

- Tentukan repository/service pattern.
- Tentukan tenant-aware data access rule.
- Tentukan standard error model.
- Tentukan entity naming.
- Tentukan route/API boundary.

### Logic (BE) Tasks

- Buat schema/entity:
  - `core_users`
  - `core_businesses`
  - `core_business_members`
  - `core_roles`
  - `core_permissions`
  - `core_role_permissions`
  - `core_user_roles`
  - `core_modules`
  - `core_business_modules`
- Buat repository placeholder untuk tiap entity.
- Buat service placeholder untuk:
  - users
  - businesses
  - memberships
  - roles
  - permissions
  - modules
- Buat seed awal untuk permission dan role dasar.

### Design (FE) Tasks

- Buat loading, error, empty layout primitives yang akan dipakai saat data belum tersedia.

### Deliverables

- Core schema tersedia.
- Repository/service boundary tersedia.
- Seed baseline tersedia.

### Acceptance Criteria

- Migration core schema berjalan.
- Seed role/permission baseline berjalan.
- Repository/service tidak mengakses database secara ad hoc dari UI.

## 8. Sprint 3: Auth, Business, Membership

### Goal

Membangun flow awal owner: register/login, business setup, dan membership owner.

### Logic (BE) Tasks

- Implement register.
- Implement login.
- Implement logout.
- Implement session handling.
- Implement create business.
- Implement create owner membership otomatis.
- Implement active business resolver.
- Implement membership lookup.

### Design (FE) Tasks

- Implement login/register UI memakai design system.
- Implement business setup UI memakai form pattern.
- Implement no-business state.
- Implement basic authenticated layout placeholder.
- Implement form validation UI.
- Implement error state dekat field.

### Architecture Tasks

- Tentukan session access convention di FE dan BE.
- Tentukan active business context contract.

### Foundation Tasks

- Tambahkan tests untuk auth dan business setup.

### Deliverables

- User dapat register/login.
- User dapat membuat business.
- Owner membership dibuat otomatis.
- Active business tersedia di frontend.

### Acceptance Criteria

- User tanpa login diarahkan ke login.
- User login tanpa business diarahkan ke business setup.
- Business setup valid membuat business dan owner membership.
- Active business dapat dibaca di UI.

## 9. Sprint 4: Permission and Module Architecture

### Goal

Membangun role/permission dan module registry sebagai kontrak modular Core App.

### Architecture Tasks

- Definisikan permission contract:
  - format permission key
  - grouping per module
  - seed strategy
- Definisikan module config contract:
  - `key`
  - `name`
  - `description`
  - `routePrefix`
  - `permissions`
  - `menus`
  - `status`
  - metadata optional
- Definisikan route metadata contract:
  - required auth
  - required business
  - required module
  - required permission

### Logic (BE) Tasks

- Implement `hasPermission(userId, businessId, permissionKey)`.
- Implement role assignment.
- Implement default owner/admin/member role.
- Implement module registry loader.
- Buat HRIS placeholder module config.
- Buat placeholder config untuk Finance, CRM, Inventory, Advertiser, Social Media.
- Seed `core_modules` dari registry.
- Seed module permissions dari registry.

### Design (FE) Tasks

- Implement module list UI basic memakai card/list dari design system.
- Implement role/permission display basic.
- Implement permission denied state.

### Foundation Tasks

- Tambahkan tests untuk permission checker dan registry loader.

### Deliverables

- Role dan permission siap.
- Module registry siap.
- HRIS placeholder terdaftar.

### Acceptance Criteria

- Owner punya permission core penuh.
- Member tanpa permission tidak dapat action terbatas.
- Registry dapat membaca HRIS dan future module placeholders.
- Permission modul bisa di-seed dari registry.

## 10. Sprint 5: Core App Shell and Dashboard

### Goal

Membangun frontend utama Core App sesuai design system: app shell, dashboard, module selector, dan dynamic sidebar.

### Design (FE) Tasks

- Implement AppShell berdasarkan `smartclock-ai`:
  - IconRail
  - GroupedSidebar
  - Brand
  - topbar
  - content area
- Implement dashboard UI:
  - business identity
  - active modules
  - available modules
  - quick access
  - module status cards
- Implement module selector/rail.
- Implement dynamic sidebar berdasarkan module menus.
- Implement table/list pattern untuk module list.
- Implement empty state untuk belum ada modul aktif.
- Implement skeleton/loading state untuk dashboard.
- Implement responsive behavior dasar.

### Architecture Tasks

- Hubungkan AppShell dengan active business, active module, dan permission model.
- Tentukan navigation generation contract:
  - input: registry, activation status, permissions
  - output: menu tree

### Logic (BE) Tasks

- Buat endpoint/service untuk dashboard data:
  - active business
  - active modules
  - available modules
  - user permissions summary
- Buat service untuk navigation data.

### Foundation Tasks

- Tambahkan visual QA checklist.
- Tambahkan tests untuk navigation filter jika memungkinkan.

### Deliverables

- Core dashboard dapat dirender.
- App shell mengikuti design system.
- Sidebar berubah berdasarkan active module.
- UI siap dipakai Sprint 6 module activation.

### Acceptance Criteria

- Dashboard menampilkan active business.
- Module list muncul.
- Sidebar menggunakan menu dari module registry.
- Menu difilter berdasarkan permission.
- Visual/UI verification: Needs human review.

## 11. Sprint 6: Module Activation Vertical Slice

### Goal

Membuktikan vertical slice Core App: owner mengaktifkan HRIS, HRIS muncul di dashboard, dan HRIS placeholder dapat dibuka.

### Logic (BE) Tasks

- Implement `core_business_modules`.
- Implement activate module service.
- Implement module status:
  - active
  - inactive
  - trial
  - expired
  - disabled
- Implement `isModuleActive(businessId, moduleKey)`.
- Implement activation permission check.
- Prevent duplicate activation.

### Design (FE) Tasks

- Implement module activation UI.
- Implement module status badge.
- Implement module activation dialog/form.
- Implement HRIS placeholder page.
- Implement module inactive state.
- Implement module active success feedback.

### Architecture Tasks

- Finalisasi module route prefix convention.
- Finalisasi module activation guard contract.

### Foundation Tasks

- Tambahkan tests untuk module activation.

### Deliverables

- Owner dapat mengaktifkan HRIS.
- HRIS muncul sebagai active module.
- HRIS placeholder dapat dibuka.
- User tanpa permission tidak dapat mengaktifkan modul.

### Acceptance Criteria

- HRIS inactive menampilkan inactive state.
- Owner activate HRIS membuat activation record.
- HRIS active muncul di dashboard dan rail/sidebar.
- HRIS route hanya dapat dibuka jika active dan permission valid.

## 12. Sprint 7: Guards, Locked States, Member MVP

### Goal

Mengeraskan akses dan menambahkan member management dasar.

### Logic (BE) Tasks

- Implement auth guard.
- Implement business guard.
- Implement membership guard.
- Implement module activation guard.
- Implement permission guard.
- Implement member list.
- Implement invite member MVP.
- Implement assign role on invite.
- Implement update member status.
- Implement disable/remove member.

### Design (FE) Tasks

- Implement locked state variants:
  - unauthenticated
  - no business
  - not business member
  - module inactive
  - permission denied
- Implement member list page.
- Implement invite member form.
- Implement role selector.
- Implement member status badges.
- Implement member empty state.

### Architecture Tasks

- Finalisasi guard response mapping.
- Finalisasi route metadata standard.
- Finalisasi member management permission rules.

### Foundation Tasks

- Tambahkan tests untuk guards dan member management.

### Deliverables

- Route guard lengkap.
- Locked states jelas.
- Member management MVP berjalan.

### Acceptance Criteria

- Semua protected route melewati guard.
- Disabled member tidak dapat mengakses business.
- User tanpa permission tidak melihat/mengakses restricted actions.
- Owner/admin dapat invite member sesuai permission.

## 13. Sprint 8: QA, Hardening, Documentation

### Goal

Menyiapkan Core App MVP agar siap menjadi fondasi HRIS dan modul kedua.

### Foundation Tasks

- Audit local development docs.
- Audit `.env.example`.
- Audit seed command.
- Audit migration command.
- Tambahkan troubleshooting notes.

### Architecture Tasks

- Tulis `docs/module-contract.md`.
- Tulis `docs/database-schema.md`.
- Tulis `docs/permission-model.md`.
- Finalisasi route/module/permission conventions.

### Design (FE) Tasks

- UI polish berdasarkan design system.
- Audit konsistensi button, form, table, dialog, empty state, sidebar.
- Audit responsive behavior.
- Audit loading/error/empty states.
- Tandai visual verification sebagai Needs human review.

### Logic (BE) Tasks

- Audit semua service/repository untuk `business_id`.
- Tambahkan tenant isolation tests.
- Tambahkan permission guard tests.
- Tambahkan module activation tests.
- Tambahkan seed verification tests.
- Hardening error handling.

### Deliverables

- Core App MVP hardening selesai.
- Dokumentasi teknis tersedia.
- Test utama tersedia.
- Siap masuk HRIS feature planning.

### Acceptance Criteria

- Semua acceptance criteria PRD utama terpenuhi.
- Tenant isolation diuji.
- Permission guard diuji.
- Module activation diuji.
- App shell dan state UI sudah direview manusia.

## 14. Kapan Frontend Sesuai Design System Dikerjakan?

Frontend mengikuti design system dimulai di **Sprint 1** dan menjadi fokus besar di **Sprint 5**.

Rinciannya:

- **Sprint 1**: port/adapt token dan komponen dasar dari `smartclock-ai`.
- **Sprint 3**: login/register dan business setup mulai memakai komponen design system.
- **Sprint 4**: module list dan permission denied state memakai card/list/badge/empty state dari design system.
- **Sprint 5**: AppShell, dashboard, module rail, grouped sidebar, dynamic navigation menjadi fokus FE utama.
- **Sprint 6**: module activation UI dan HRIS placeholder memakai design system.
- **Sprint 7**: locked states dan member management UI memakai design system.
- **Sprint 8**: polish dan audit konsistensi visual.

Jadi, design system tidak menunggu backend selesai. Ia dibangun sebagai FE foundation sejak awal, tetapi integrasi dashboard/navigation penuh baru realistis setelah module registry dan permission contract tersedia.

## 15. Dependency Map

```text
Sprint 0 Foundation
  -> Sprint 1 Design System Foundation
  -> Sprint 2 Core Data Architecture
    -> Sprint 3 Auth + Business
      -> Sprint 4 Permission + Module Registry
        -> Sprint 5 App Shell + Dashboard
          -> Sprint 6 Module Activation Slice
            -> Sprint 7 Guards + Member MVP
              -> Sprint 8 QA + Documentation
```

Dependency penting:

- Design (FE) Sprint 1 bisa berjalan paralel dengan architecture planning, selama tidak redesign source `smartclock-ai`.
- App shell Sprint 5 membutuhkan active business, permission, module registry, dan activation data minimal.
- Module activation Sprint 6 membutuhkan module registry dan permission checker.
- Guards Sprint 7 membutuhkan auth, business, membership, module activation, dan permission.

## 16. Suggested Task Priority

### Must Have

- Project foundation.
- UI foundation dari `smartclock-ai`.
- Core schema.
- Auth.
- Business setup.
- Membership owner.
- Role/permission default.
- Module registry.
- HRIS placeholder.
- Dashboard shell.
- Module activation.
- Route guard.
- Tenant isolation tests.

### Should Have

- Member invite.
- Role assignment UI.
- Module list filter/search.
- Locked state variants.
- Documentation for module contract.
- Documentation for permission model.

### Could Have

- Multi-business switcher.
- Trial/expired visual state detail.
- Basic subscription placeholder.
- Internal admin module management.
- Advanced audit log.

### Won't Have for MVP

- Marketplace.
- Microservices.
- Database per module.
- Full billing/payment.
- HRIS detail features.
- Cross-module reporting.

## 17. Recommended First Vertical Slice

Vertical slice pertama sebaiknya:

1. UI foundation tersedia dari `smartclock-ai`.
2. User register/login.
3. User membuat business.
4. Owner role otomatis dibuat.
5. HRIS module muncul di module list.
6. Owner mengaktifkan HRIS.
7. HRIS muncul di dashboard shell.
8. User membuka HRIS placeholder.
9. Guard menolak akses jika HRIS inactive atau permission tidak valid.

Slice ini memvalidasi Foundation, Architecture, Design (FE), dan Logic (BE) sekaligus tanpa masuk ke detail HRIS.

## 18. Documentation Outputs

- `docs/core-app-prd.md`
- `docs/core-app-implementation-plan.md`
- `docs/module-contract.md`
- `docs/database-schema.md`
- `docs/permission-model.md`
- `docs/design-system.md`
- `docs/local-development.md`
- `docs/hris-module-planning.md` setelah Core App disepakati.

## 19. Open Decisions Before Build

- Framework final untuk web/app/API.
- Database provider dan migration tool.
- Auth provider.
- Cara adopsi design system:
  - copy selected files,
  - extract package,
  - atau keep as reference.
- Invite member strategy.
- Apakah MVP mendukung multi-business switching.
- Apakah module activation memakai `trial` sejak awal atau cukup `active/inactive`.
- Apakah role editor dibangun penuh atau memakai seed role default dulu.

## 20. Definition of Done per Workstream

### Foundation Done

- App berjalan lokal.
- Command dev/test/lint/migration/seed tersedia.
- `.env.example` tersedia.
- Local development docs tersedia.

### Architecture Done

- Package boundary jelas.
- Module contract jelas.
- Permission contract jelas.
- Route guard contract jelas.
- Data access convention wajib `business_id`.

### Design (FE) Done

- Komponen mengikuti source `smartclock-ai`.
- App shell, form, table, dialog, empty state, locked state konsisten.
- Tidak ada redesign tanpa keputusan eksplisit.
- Visual/UI verification: Needs human review.

### Logic (BE) Done

- Core entities berjalan.
- Service/repository tenant-aware.
- Permission checker berjalan.
- Module activation berjalan.
- Guard berjalan.
- Tests utama tersedia.

## 21. Reference

- `docs/core-app-prd.md`
- `erp-all-in-one-architecture-draft.md`
- `smartclock-ai/src/pages/design-system`
- `smartclock-ai/src/components/ds`
- `smartclock-ai/src/components/ui`

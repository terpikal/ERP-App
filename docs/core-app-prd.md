# PRD Core App ERP All-in-One

## 1. Ringkasan

Core App adalah platform inti untuk ERP All-in-One. Core App menangani identitas user, business/tenant, membership, role, permission, module registry, module activation, dashboard utama, dan navigation shell lintas modul.

Core App tidak berisi business logic detail setiap modul. Modul seperti HRIS, Finance, CRM, Inventory, Advertiser, dan Social Media berjalan di atas fondasi Core App melalui kontrak modul yang konsisten.

Untuk MVP, Core App harus cukup kuat untuk mendukung HRIS sebagai modul pertama dan menjadi template integrasi modul berikutnya.

## 2. Latar Belakang

ERP All-in-One akan menjadi platform SaaS modular untuk business owner. Setiap bisnis dapat mengaktifkan modul operasional sesuai kebutuhan. Agar modul dapat berkembang tanpa saling mengganggu, platform membutuhkan core layer yang mengatur tenant, user, akses, aktivasi modul, dan navigasi.

Tanpa Core App yang jelas, risiko utama adalah:

- Data antar bisnis bercampur.
- Modul punya pola permission dan navigation yang berbeda-beda.
- Business logic modul bocor ke platform inti.
- Tim sulit mengembangkan modul secara paralel.
- MVP menjadi terlalu kompleks jika langsung memakai microservices atau database terpisah.

## 3. Tujuan Produk

- Menyediakan satu platform inti untuk mengelola bisnis, user, membership, role, permission, module registry, dan module activation.
- Memungkinkan business owner memilih dan mengaktifkan modul sesuai kebutuhan bisnis.
- Menyediakan dashboard utama sebagai pintu masuk ke seluruh modul aktif.
- Menyediakan navigation shell yang berubah berdasarkan modul aktif dan permission user.
- Menjamin semua akses data bersifat tenant-aware melalui `business_id`.
- Membuat kontrak modul yang dapat digunakan HRIS sebagai modul pertama dan modul lain di masa depan.

## 4. Non-Goals

Hal berikut tidak termasuk scope Core App MVP:

- Fitur detail HRIS seperti attendance, leave, payroll, employee management, dan approval flow.
- Business logic detail Finance, CRM, Inventory, Advertiser, atau Social Media.
- Marketplace third-party module.
- Database terpisah per modul.
- Microservices.
- Billing kompleks, invoice otomatis, payment gateway, atau proration.
- Advanced cross-module reporting.
- Workflow automation lintas modul.
- White-label enterprise.
- Mobile native app.

## 5. Target User

### Business Owner

Pemilik bisnis yang membuat akun, membuat business/tenant, memilih modul, mengundang member, dan mengatur akses dasar.

### Admin Bisnis

User internal bisnis yang membantu mengelola member, role, permission, dan konfigurasi modul sesuai hak akses yang diberikan owner.

### Module User

User yang memakai modul tertentu, misalnya HR manager membuka HRIS atau finance staff membuka Finance. Akses mereka dibatasi oleh business membership dan permission modul.

### Internal Product/Engineering Team

Tim yang membangun modul baru dan membutuhkan kontrak standar agar modul dapat didaftarkan, diaktifkan, diberi permission, dan muncul di navigation shell.

## 6. Scope MVP

### In Scope

- Register/login.
- Business setup setelah register.
- Tenant model berbasis `business_id`.
- Business membership.
- Invite member sederhana.
- Module registry internal.
- Module activation per business.
- Main dashboard.
- Module selector.
- Dynamic sidebar/menu berdasarkan module registry, module activation, dan permission.
- Role dan permission basic.
- Route guard untuk login, business membership, module activation, dan permission.
- Empty/locked state untuk modul yang belum aktif atau tidak dapat diakses.
- HRIS module placeholder sebagai pembuktian kontrak modul.

### Out of Scope

- Detail fitur HRIS.
- Subscription billing lengkap.
- Multi-business switching kompleks.
- External partner module/plugin.
- Advanced audit log.
- Granular approval workflow lintas modul.
- Dedicated admin super console untuk internal SaaS operator.

## 7. Product Principles

- Core hanya mengetahui metadata modul, bukan logic detail modul.
- Semua data bisnis wajib tenant-aware.
- Permission harus granular sejak awal.
- Role adalah kumpulan permission, bukan akses global yang kaku.
- HRIS menjadi modul pertama untuk membuktikan kontrak modul.
- Modular monolith dipakai untuk mempercepat MVP dan menjaga kompleksitas tetap masuk akal.
- UI Core App harus operasional, jelas, dan konsisten untuk penggunaan harian.

## 8. User Flow Utama

### 8.1 Owner Onboarding

1. Owner membuka aplikasi.
2. Owner register atau login.
3. Jika belum punya business, sistem mengarahkan ke business setup.
4. Owner mengisi nama bisnis, industry, dan ukuran bisnis.
5. Sistem membuat business/tenant.
6. Sistem membuat owner sebagai business member.
7. Owner diarahkan ke module selection atau main dashboard.

### 8.2 Module Activation

1. Owner membuka daftar modul.
2. Sistem menampilkan modul yang tersedia dari module registry.
3. Owner memilih modul, misalnya HRIS.
4. Sistem membuat record activation di `core_business_modules`.
5. Sistem menampilkan modul tersebut sebagai active module.
6. Navigation shell menampilkan menu modul sesuai registry dan permission owner.

### 8.3 Member Invite

1. Owner/admin membuka member management.
2. Owner/admin memasukkan email member.
3. Owner/admin memilih role awal.
4. Sistem membuat invitation atau member record pending.
5. Member menerima akses setelah proses accept/join.
6. Member hanya dapat mengakses business dan modul sesuai permission.

### 8.4 Accessing a Module

1. User login.
2. User memilih business aktif.
3. User membuka module route, misalnya `/app/hris`.
4. Sistem mengecek login status.
5. Sistem mengecek business membership.
6. Sistem mengecek apakah module aktif untuk business tersebut.
7. Sistem mengecek permission user.
8. Jika lolos, user masuk ke modul.
9. Jika gagal, sistem menampilkan locked/unauthorized state yang sesuai.

## 9. Functional Requirements

### 9.1 Authentication

- User dapat register dengan nama, email, dan password atau auth provider.
- User dapat login dan logout.
- Sistem harus memiliki session state yang dapat digunakan route guard.
- User yang belum login tidak boleh mengakses app shell.
- Setelah login, user diarahkan ke business setup jika belum punya business membership.

### 9.2 Business/Tenant Management

- Owner dapat membuat business baru.
- Business minimal memiliki `id`, `name`, `industry`, `size`, `owner_id`, `created_at`, dan `updated_at`.
- Setiap business menjadi tenant terpisah.
- Semua akses data modul harus memakai `business_id`.
- Sistem harus memiliki mekanisme menentukan active business untuk session user.

### 9.3 Membership

- User dapat menjadi member dari satu atau lebih business.
- Membership minimal memiliki `business_id`, `user_id`, `status`, dan `joined_at`.
- User hanya boleh mengakses business tempat dia menjadi member aktif.
- Owner/admin dapat melihat daftar member.
- Owner/admin dapat mengundang member sederhana.
- Owner/admin dapat mengubah status member jika punya permission.

### 9.4 Module Registry

- Core App harus memiliki daftar modul internal yang tersedia.
- Setiap module config minimal memiliki:
  - `key`
  - `name`
  - `description`
  - `routePrefix`
  - `permissions`
  - `menus`
- Core App membaca module registry untuk menampilkan module list, module selector, route prefix, permission seed, dan dynamic navigation.
- Modul selain HRIS boleh berupa placeholder config pada MVP.

### 9.5 Module Activation

- Owner/admin dengan permission dapat mengaktifkan modul untuk business.
- Module activation disimpan di core database.
- Status module activation minimal:
  - `active`
  - `inactive`
  - `trial`
  - `expired`
  - `disabled`
- User tidak boleh membuka modul yang belum aktif, expired, atau disabled untuk business tersebut.
- Sistem harus menampilkan state yang jelas jika modul belum aktif.

### 9.6 Role and Permission

- Core App menggunakan permission granular.
- Role adalah kumpulan permission.
- Permission minimal mencakup:
  - `core.business.update`
  - `core.module.activate`
  - `core.member.invite`
  - `core.member.manage`
  - `core.role.manage`
  - placeholder permission untuk HRIS.
- User dapat memiliki role per business.
- Akses action dan page harus dicek berdasarkan kombinasi `user_id`, `business_id`, dan permission.
- Owner memiliki permission penuh untuk business yang dia buat.

### 9.7 Dashboard Shell

- Core App menyediakan main dashboard setelah user login dan punya business aktif.
- Dashboard menampilkan:
  - business aktif
  - modul aktif
  - quick access ke modul
  - status dasar modul
  - prompt untuk mengaktifkan modul jika belum ada modul aktif
- Dashboard tidak menampilkan data detail modul di MVP kecuali ringkasan placeholder yang aman.

### 9.8 Dynamic Navigation

- App shell harus mendukung navigation modular.
- Module rail atau module selector menampilkan modul aktif yang dapat diakses user.
- Sidebar/menu menampilkan menu modul yang sedang aktif.
- Menu item hanya muncul jika user punya permission yang dibutuhkan.
- Jika user tidak punya permission, sistem tidak boleh menampilkan menu/action tersebut atau harus menampilkan disabled state yang jelas.

### 9.9 Route Guard

Setiap route app harus melewati guard berikut:

1. User login.
2. User memiliki active business.
3. User adalah member aktif dari business tersebut.
4. Jika route modul, module aktif untuk business tersebut.
5. User memiliki permission yang dibutuhkan.

Guard harus menghasilkan state yang berbeda:

- unauthenticated
- no business
- not business member
- module inactive
- permission denied

### 9.10 HRIS Placeholder

- HRIS harus terdaftar sebagai modul pertama.
- HRIS harus memiliki route prefix.
- HRIS harus memiliki placeholder navigation.
- HRIS harus memiliki placeholder permission.
- HRIS tidak perlu memiliki fitur detail pada Core App PRD.
- Tujuan HRIS placeholder adalah membuktikan module registry, activation, navigation, dan guard.

## 10. Data Requirements

### 10.1 Core Entities

```text
core_users
core_businesses
core_business_members
core_modules
core_business_modules
core_roles
core_permissions
core_role_permissions
core_user_roles
```

### 10.2 Required Tenant Rule

Semua data operasional modul wajib memiliki:

```text
business_id
```

Semua repository/service modul wajib menerima `businessId` dan memfilter query berdasarkan `business_id`.

### 10.3 Standard Module Table Fields

Setiap table modul minimal memiliki:

```text
id
business_id
created_at
updated_at
deleted_at
created_by
updated_by
```

Untuk data dengan audit lebih kuat, tambahkan:

```text
status
approved_by
approved_at
metadata
```

## 11. UX Requirements

### 11.1 App Shell

- App shell harus terasa seperti platform kerja, bukan landing page.
- Navigasi utama harus jelas membedakan platform/core area dan module area.
- User harus selalu tahu business aktif dan modul aktif.
- Switching modul harus mudah dipahami.

### 11.2 Empty and Locked States

Core App harus menyediakan state untuk:

- belum ada business
- belum ada modul aktif
- modul belum aktif
- permission denied
- member invitation empty
- role/permission belum dikonfigurasi

State harus memberi alasan dan next action yang jelas.

### 11.3 Forms

- Form business setup harus sederhana dan tidak terlalu panjang.
- Form invite member harus jelas membedakan email, role, dan status invite.
- Form module activation harus menampilkan status modul sebelum user mengaktifkan.
- Validasi error harus muncul dekat field terkait.

### 11.4 Tables and Lists

- Member list, role list, dan module list harus memiliki search/filter minimal jika data sudah cukup banyak.
- Row action harus konsisten.
- Status harus memakai badge yang mudah dibaca.

## 12. Permission Matrix MVP

| Area | Permission | Owner | Admin | Member |
|---|---|---:|---:|---:|
| Business | `core.business.update` | Yes | Optional | No |
| Module | `core.module.activate` | Yes | Optional | No |
| Member | `core.member.invite` | Yes | Optional | No |
| Member | `core.member.manage` | Yes | Optional | No |
| Role | `core.role.manage` | Yes | Optional | No |
| Dashboard | `core.dashboard.read` | Yes | Yes | Yes |
| HRIS Placeholder | `hris.dashboard.read` | Yes | By role | By role |

Catatan: Admin permissions dapat dikonfigurasi melalui role.

## 13. Success Metrics

MVP Core App dianggap berhasil jika:

- Owner dapat register, membuat business, dan masuk ke dashboard.
- Owner dapat melihat daftar modul.
- Owner dapat mengaktifkan HRIS.
- HRIS muncul di navigation shell setelah aktif.
- User tanpa permission tidak dapat membuka route/action terlarang.
- Data access selalu membutuhkan `business_id`.
- Modul placeholder dapat mengikuti kontrak registry yang sama.
- Tim dapat menambahkan modul kedua tanpa mengubah logic core secara besar.

## 14. Acceptance Criteria

### Authentication and Business Setup

- Given user baru register, when belum punya business, then user diarahkan ke business setup.
- Given business setup valid, when form disubmit, then business dibuat dan user menjadi owner.
- Given user belum login, when membuka app route, then user diarahkan ke login.

### Module Registry and Activation

- Given HRIS ada di registry, when owner membuka module list, then HRIS muncul sebagai available module.
- Given HRIS belum aktif, when user membuka `/app/hris`, then sistem menampilkan module inactive state.
- Given owner mengaktifkan HRIS, when kembali ke dashboard, then HRIS muncul sebagai active module.

### Permission Guard

- Given user tidak punya permission `core.module.activate`, when membuka action aktivasi modul, then action tidak tersedia atau ditolak.
- Given user bukan member business, when mencoba membuka business route, then akses ditolak.
- Given user punya permission yang sesuai, when membuka route modul aktif, then halaman modul dapat diakses.

### Dynamic Navigation

- Given HRIS aktif dan user punya permission HRIS, when user memilih HRIS, then sidebar menampilkan menu HRIS.
- Given user tidak punya permission menu tertentu, when sidebar dirender, then menu tersebut tidak muncul atau disabled.

## 15. Risks and Mitigation

### Risiko: Tenant data leak

Mitigasi:

- Semua table modul wajib punya `business_id`.
- Semua service/repository wajib menerima `businessId`.
- Tambahkan automated test untuk tenant isolation.
- Pertimbangkan Row Level Security jika memakai Supabase/PostgreSQL secara intensif.

### Risiko: Core terlalu mengetahui detail modul

Mitigasi:

- Core hanya membaca module registry, activation, permission, dan navigation metadata.
- Logic detail modul tetap di package/folder modul.
- Modul mendaftarkan route, menu, permission, dan metadata sendiri.

### Risiko: Permission terlalu sederhana untuk kebutuhan masa depan

Mitigasi:

- Gunakan permission granular sejak MVP.
- Role hanya menjadi grouping permission.
- Permission selalu dievaluasi per business.

### Risiko: Scope MVP melebar

Mitigasi:

- Detail HRIS dibuat di dokumen planning terpisah.
- Billing kompleks, marketplace, dan reporting lintas modul tetap non-goals.
- Core App MVP hanya membuktikan tenant, module activation, navigation, dan permission.

## 16. Open Questions

- Apakah satu user perlu bisa memiliki banyak business pada MVP pertama, atau cukup satu business aktif?
- Apakah invite member memakai email invitation sungguhan atau cukup membuat pending member record dulu?
- Apakah billing/subscription hanya placeholder status atau perlu subscription table sejak awal?
- Apakah permission editor dibuat UI lengkap di MVP atau cukup seed role default?
- Apakah module activation mendukung trial sejak MVP atau hanya active/inactive dulu?
- Apakah Core App akan memakai Supabase Auth, custom auth, atau provider lain?

## 17. Definition of Done

Core App MVP selesai jika:

- Register/login berjalan.
- Business setup berjalan.
- Business membership berjalan.
- Owner role dan permission default tersedia.
- Module registry tersedia.
- HRIS placeholder terdaftar sebagai modul.
- Module activation untuk HRIS berjalan.
- Dashboard menampilkan modul aktif.
- Dynamic navigation mengikuti modul aktif dan permission.
- Route guard berjalan untuk auth, business, membership, module activation, dan permission.
- Tenant isolation diuji minimal pada service/repository utama.
- Dokumentasi module contract tersedia untuk modul berikutnya.

## 18. Reference

- `erp-all-in-one-architecture-draft.md`

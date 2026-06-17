# Draft Arsitektur Proyek ERP All-in-One

## 1. Ringkasan Produk

ERP All-in-One adalah platform SaaS modular untuk business owner. Di dalam satu platform, bisnis dapat mengaktifkan aplikasi operasional sesuai kebutuhan, seperti HRIS, Advertiser, Social Media Management, Finance, CRM, Inventory, dan modul lain di masa depan.

Untuk MVP, modul pertama yang dikembangkan adalah **HRIS**. HRIS akan menjadi template standar untuk pola pengembangan modul berikutnya.

## 2. Tujuan Utama

- Membuat satu platform inti untuk mengelola bisnis, user, role, permission, subscription, dan aktivasi modul.
- Memungkinkan setiap bisnis memilih modul yang ingin digunakan.
- Menyediakan dashboard utama sebagai pintu masuk ke semua modul aktif.
- Menyediakan sidebar/menu dinamis sesuai modul yang sedang dipakai.
- Membuat fondasi teknis yang memudahkan tim berbeda mengembangkan modul berbeda tanpa saling mengganggu.
- Menghindari kompleksitas microservices dan database terpisah terlalu dini.

## 3. Rekomendasi Arsitektur

Rekomendasi terbaik untuk tahap awal adalah:

```text
Modular Monolith
+ Monorepo
+ Single PostgreSQL Database
+ Multi-tenant via business_id
+ Module Registry
+ Module Activation
+ Granular Permission
```

Artinya, aplikasi tetap berada dalam satu platform utama, tetapi kode, database table, permission, route, dan menu dipisahkan secara modular.

## 4. Alasan Memilih Modular Monolith

Modular monolith cocok untuk MVP karena:

- Development lebih cepat dibanding microservices.
- Integrasi antar modul lebih mudah.
- Auth, permission, dan tenant management tetap terpusat.
- Setup local development lebih sederhana.
- Database migration lebih mudah dikontrol.
- Tim tetap bisa bekerja per modul melalui struktur folder/package yang jelas.
- Jika modul tertentu tumbuh besar, modul tersebut masih bisa dipisah menjadi service sendiri di masa depan.

Microservices atau database terpisah per modul belum direkomendasikan untuk tahap MVP karena akan menambah kompleksitas deployment, sinkronisasi data, observability, dan integrasi lintas modul.

## 5. Konsep Platform

Platform dibagi menjadi dua area besar:

```text
Core Platform
- Auth
- Business setup
- User & membership
- Role & permission
- Module registry
- Module activation
- Subscription/billing sebagai future core capability
- Dashboard shell
- Shared navigation

Business Modules
- HRIS
- Advertiser
- Social Media
- Finance
- CRM
- Inventory
- Modul lain
```

Core Platform tidak menyimpan logic detail masing-masing modul. Core hanya mengetahui modul apa yang tersedia, bisnis mana yang mengaktifkan modul tersebut, dan user mana yang boleh mengaksesnya.

## 6. Flow User

Flow utama business owner:

```text
1. Owner register/login
2. Owner setup informasi bisnis
3. Sistem membuat business/tenant
4. Owner memilih modul aplikasi
5. Sistem mengaktifkan modul untuk bisnis tersebut
6. Owner masuk ke dashboard utama
7. Dashboard menampilkan modul aktif
8. Owner membuka salah satu modul, misalnya HRIS
9. Sidebar berubah mengikuti menu HRIS
10. User bekerja di dalam modul HRIS
```

## 7. Multi-tenant Model

Setiap bisnis dianggap sebagai satu tenant.

Entity utama:

```text
Business
- id
- name
- industry
- size
- owner_id
- created_at
- updated_at

User
- id
- name
- email
- auth_provider_id
- password_hash jika nanti memilih custom auth
- created_at
- updated_at

BusinessMember
- id
- business_id
- user_id
- status
- joined_at
```

Semua data operasional modul wajib memiliki `business_id`.

Contoh pola:

```text
hris_[domain_table].business_id
ads_[domain_table].business_id
social_[domain_table].business_id
```

Aturan penting:

- Semua query data bisnis wajib difilter berdasarkan `business_id`.
- User hanya boleh mengakses data dari bisnis tempat dia menjadi member.
- Permission dicek berdasarkan kombinasi `user_id`, `business_id`, dan permission modul.

## 8. Rekomendasi Database

Gunakan:

```text
PostgreSQL
Single database
Table prefix per domain/modul
Centralized migration
business_id untuk isolasi tenant
```

Untuk MVP, jangan gunakan database terpisah per modul.

Catatan: schema dan migration production mengikuti Drizzle ORM dan Drizzle Kit.

### Core Tables

```text
core_businesses
core_users
core_business_members
core_modules
core_business_modules
core_roles
core_permissions
core_role_permissions
core_user_roles
```

### HRIS Tables

```text
hris_[domain_table_1]
hris_[domain_table_2]
hris_[domain_table_3]
```

Catatan: detail table dan fitur HRIS belum ditentukan di dokumen ini. HRIS hanya dipakai sebagai modul pertama untuk membuktikan pola arsitektur modular.

### Future Module Tables

```text
ads_accounts
ads_campaigns
ads_reports

social_channels
social_posts
social_schedules

finance_accounts
finance_transactions
finance_invoices
```

## 9. Standar Table Modul

Setiap table modul minimal memiliki field:

```text
id
business_id
created_at
updated_at
deleted_at
created_by
updated_by
```

Untuk data yang membutuhkan audit lebih kuat, tambahkan:

```text
status
approved_by
approved_at
metadata
```

## 10. Module Registry

Setiap modul harus punya file konfigurasi standar.

Contoh struktur module config:

```ts
export const hrisModule = {
  key: "hris",
  name: "HRIS",
  description: "Human resource management module",
  routePrefix: "/app/hris",
  permissions: [
    "hris.example.read",
    "hris.example.create",
    "hris.example.update"
  ],
  menus: [
    {
      label: "Example Page",
      path: "/app/hris/example",
      permission: "hris.example.read"
    }
  ]
};
```

Catatan: permission dan menu di atas hanya contoh format. Detail menu dan permission HRIS akan dibahas pada tahap desain modul HRIS.

Core Platform membaca module registry untuk:

- Menampilkan daftar modul yang tersedia.
- Menampilkan modul yang aktif untuk bisnis.
- Membentuk menu sidebar dinamis.
- Mendaftarkan permission modul.
- Menentukan route prefix modul.

## 11. Module Activation

Module activation disimpan di core database.

Contoh table:

```text
core_modules
- id
- key
- name
- description
- status

core_business_modules
- id
- business_id
- module_id
- status
- activated_at
- activated_by
```

Status module activation:

```text
active
inactive
trial
expired
disabled
```

Saat user membuka route modul, sistem harus mengecek:

```text
1. Apakah user login?
2. Apakah user member dari business tersebut?
3. Apakah module aktif untuk business tersebut?
4. Apakah user punya permission untuk halaman/action tersebut?
```

## 12. Role dan Permission

Gunakan permission granular, bukan hanya role global.

Contoh role:

```text
owner
admin
hr_manager
employee
ads_manager
finance_staff
```

Contoh permission:

```text
core.business.update
core.module.activate
core.member.invite

hris.example.read
hris.example.create
hris.example.update

ads.campaign.read
ads.campaign.create

social.post.publish
```

Role hanya menjadi kumpulan permission. Dengan begitu, satu user bisa punya akses HRIS tanpa otomatis punya akses ke Finance atau Advertiser.

## 13. Struktur Monorepo

Rekomendasi struktur project:

```text
erp-platform/
  apps/
    web/
    api/

  packages/
    core/
      auth/
      businesses/
      users/
      modules/
      permissions/
      billing/

    modules/
      hris/
        module.config.ts
        permissions.ts
        navigation.ts
        database/
        services/
        repositories/
        validators/
        pages/
        api/

      advertiser/
        module.config.ts
        permissions.ts
        navigation.ts
        database/
        services/
        repositories/
        validators/
        pages/
        api/

      social-media/
        module.config.ts
        permissions.ts
        navigation.ts
        database/
        services/
        repositories/
        validators/
        pages/
        api/

    ui/
    database/
    shared/
```

Untuk awal, modul selain HRIS boleh dibuat sebagai placeholder config saja. Implementasi penuh dimulai setelah pola HRIS stabil.

## 14. Kolaborasi Tim

Gunakan satu repository utama dengan pembagian ownership per folder.

Contoh:

```text
Core Team
- packages/core
- apps/web shell
- apps/api shared logic
- database core schema

HRIS Team
- packages/modules/hris
- hris_* tables
- hris permissions
- hris UI pages

Advertiser Team
- packages/modules/advertiser
- ads_* tables
- ads permissions
- ads UI pages
```

Gunakan branch per fitur:

```text
feature/core-module-registry
feature/hris-employee-management
feature/hris-attendance
feature/hris-leave-request
feature/advertiser-campaign
```

Gunakan `CODEOWNERS`:

```text
/packages/core/ @core-team
/packages/modules/hris/ @hris-team
/packages/modules/advertiser/ @ads-team
/packages/modules/social-media/ @social-team
/packages/ui/ @frontend-team
```

## 15. Standar Modul Baru

Setiap modul baru wajib menyediakan:

```text
1. module.config.ts
2. permissions.ts
3. navigation.ts
4. database schema/migration
5. seed default permissions
6. service layer
7. repository/data access layer
8. validation schema
9. UI pages
10. API routes/controllers
11. tests minimal
```

Checklist integrasi modul baru:

```text
1. Register module ke module registry
2. Tambah database tables dengan prefix modul
3. Tambah migration
4. Tambah default permissions
5. Tambah menu navigation
6. Tambah route prefix
7. Tambah module activation support
8. Tambah guard untuk business_id dan permission
9. Tambah seed/demo data jika dibutuhkan
10. Tambah test untuk akses tenant dan permission
```

## 16. Scope MVP

MVP direkomendasikan berisi:

### Core Platform

- Register/login.
- Business setup.
- Invite member sederhana.
- Module registry.
- Module activation.
- Main dashboard.
- Dynamic sidebar.
- Role dan permission basic.

### HRIS Module

- HRIS dipakai sebagai modul pertama.
- Detail fitur HRIS belum diputuskan di dokumen ini.
- Pembahasan fitur HRIS dibuat dalam dokumen/module planning terpisah.
- Fokus MVP di dokumen ini adalah menyiapkan fondasi agar HRIS dan modul lain bisa dipasang secara modular.

### Belum Termasuk MVP

- Marketplace modul third-party.
- Database terpisah per modul.
- Microservices.
- Billing kompleks.
- Fitur detail HRIS.
- Advanced reporting lintas modul.
- Workflow automation lintas modul.
- White-label enterprise.

## 17. Roadmap Teknis

### Phase 1: Platform Foundation

- Setup monorepo.
- Setup database.
- Setup auth.
- Setup business/tenant model.
- Setup membership.
- Setup role/permission.
- Setup module registry.
- Setup module activation.

### Phase 2: Dashboard Shell

- Main dashboard.
- Module selector.
- Dynamic sidebar.
- Route guard.
- Permission guard.
- Empty state untuk modul belum aktif.

### Phase 3: HRIS Module Foundation

- HRIS module config.
- HRIS route prefix.
- HRIS placeholder navigation.
- HRIS placeholder permission.
- HRIS database pattern mengikuti standar modul.
- HRIS module guard untuk business dan permission.

### Phase 4: HRIS Feature Planning

- Bahas scope fitur HRIS secara terpisah.
- Tentukan entity, flow, permission, dan prioritas HRIS.
- Baru setelah itu mulai implementasi fitur detail HRIS.

### Phase 5: Modul Kedua

- Pilih modul kedua, misalnya Advertiser atau Social Media.
- Gunakan HRIS sebagai template modul.
- Validasi apakah module contract sudah cukup reusable.

## 18. Risiko dan Mitigasi

### Risiko: Data antar bisnis bocor

Mitigasi:

- Semua table modul wajib punya `business_id`.
- Semua repository/service wajib menerima `businessId`.
- Tambahkan automated test untuk tenant isolation.
- Pertimbangkan Row Level Security jika memakai Supabase/PostgreSQL secara intensif.

### Risiko: Modul berkembang tidak konsisten

Mitigasi:

- Tetapkan module contract sejak awal.
- HRIS dijadikan template standar.
- Gunakan shared UI components.
- Gunakan CODEOWNERS.
- Review PR berdasarkan ownership modul.

### Risiko: Database menjadi berantakan

Mitigasi:

- Gunakan prefix table per modul.
- Migration harus direview.
- Setiap modul punya dokumentasi schema.
- Hindari table generic yang dipakai semua modul tanpa kepemilikan jelas.

### Risiko: Core terlalu banyak tahu logic modul

Mitigasi:

- Core hanya mengelola registry, activation, permission, dan shell.
- Business logic modul tetap berada di folder modul.
- Modul mendaftarkan menu, permission, route, dan metadata sendiri.

## 19. Keputusan Arsitektur Awal

Keputusan yang direkomendasikan tetap menggunakan modular monolith monorepo. Detail keputusan teknis yang lebih operasional dicatat di `docs/adr-0001-core-app-architecture.md` agar perubahan stack, storage, ORM, dan auth dapat dilacak tanpa membuat draft arsitektur ini terlalu berat.
Keputusan implementasi detail dicatat di `docs/adr-0002-core-app-implementation-decisions.md`, termasuk auth mapping, schema v1, module contract, route structure, localStorage boundary, billing MVP scope, dan human review workflow.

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
First module: HRIS
Module loading: Internal module registry
Permission model: Granular permission per module
Future scale path: Extract heavy modules into service/package when needed
```

Catatan penting:

- localStorage hanya boleh dipakai untuk prototype/mock adapter awal, bukan auth atau data produksi.
- UI sebaiknya berkomunikasi ke data adapter, sehingga sumber data dapat berganti dari mock/localStorage ke Supabase tanpa merombak seluruh UI.
- Schema dan migration production mengikuti Drizzle ORM dan Drizzle Kit.
- Supabase Auth dapat dipakai untuk identitas/login, tetapi role dan permission tetap dikelola oleh Core App.

## 20. Prinsip Pengembangan

- Build HRIS sebagai modul pertama dan template modul berikutnya.
- Jangan membuat core bergantung pada detail HRIS.
- Jangan pisah database terlalu awal.
- Jangan membuat plugin marketplace sebelum kebutuhan valid.
- Semua modul harus mengikuti contract yang sama.
- Semua data bisnis harus tenant-aware.
- Permission harus granular sejak awal.
- Struktur folder harus mendukung tim bekerja paralel.

# ERP Core App Product Context

## Product

ERP Core App adalah fondasi modular untuk ERP all-in-one. Core app menangani identitas user, business/workspace, membership, roles, permissions, registry modul, dan guard akses sebelum modul domain seperti HRIS, finance, inventory, atau POS ditambahkan.

## Primary Users

- Business owner yang membuat workspace dan mengatur modul.
- Admin internal yang mengelola akses, role, dan konfigurasi bisnis.
- Member/staff yang memakai modul sesuai permission.

## Product Shape

- Modular monolith monorepo.
- Next.js sebagai app shell utama.
- Supabase/Postgres sebagai target data jangka panjang.
- Local-first fallback boleh dipakai untuk tahap awal, tetapi kontrak data tetap disiapkan agar mudah pindah ke Supabase.
- Drizzle dipakai sebagai ORM/query layer.

## UX Direction

- UI harus mengikuti ERP Design System dari port `smartclock-ai`.
- App terasa seperti product/admin tool: padat, jelas, operasional, dan mudah dipindai.
- Gunakan komponen design system sebelum membuat komponen baru.
- Komponen baru harus masuk layer DS/UI, reusable, dan mengikuti token, spacing, typography, state, serta behavior yang sudah ada.
- Visual verification dilakukan oleh human reviewer kecuali browser verification diminta eksplisit.

## Current Development Focus

- Sprint 4 fokus pada access control dan module registry.
- Registry modul menjadi sumber kebenaran untuk daftar modul, permission, navigation, dan route metadata.
- Permission denied state harus reusable agar bisa dipakai oleh route guard dan halaman modul.

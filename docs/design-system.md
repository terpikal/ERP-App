# ERP Design System

## 1. Status Dokumen

Dokumen ini mendefinisikan design system yang akan dipakai untuk Core App ERP All-in-One.

Source of truth visual saat ini adalah project:

```text
C:\ERP-App\smartclock-ai
```

Halaman review visual:

```text
http://127.0.0.1:5174/design-system
```

Dokumen ini tidak menggantikan halaman `/design-system`. Halaman tersebut adalah katalog visual dan behavior komponen. Dokumen ini menjelaskan aturan pemakaian, inventory resmi, dan cara mengadopsinya ke ERP.

## 2. Prinsip Utama

- Jangan redesign design system `smartclock-ai` tanpa keputusan eksplisit.
- Gunakan komponen yang sudah ada sebelum membuat komponen baru.
- Jadikan `components/ds` sebagai layer resmi di atas primitive `components/ui`.
- Halaman aplikasi ERP tidak boleh membuat komponen custom sendiri jika DS sudah menyediakan pola yang sama.
- Komponen baru hanya boleh dibuat jika DS belum menyediakan kebutuhan tersebut.
- Komponen baru wajib dibuat di layer DS/UI package, bukan langsung di halaman aplikasi.
- Komponen baru wajib mengikuti style, token, spacing, typography, icon style, state, dan behavior yang sudah ada di DS.
- Komponen baru wajib reusable dan tidak boleh hanya menyelesaikan satu halaman spesifik.
- Untuk behavior kompleks seperti select, dialog, popover, tabs, tooltip, dropdown, dan calendar, komponen DS harus memakai primitive shadcn/Radix sebagai fondasi behavior, bukan behavior manual.
- Untuk Core App ERP, ubah copy/domain dari HR/Admin menjadi ERP/module-neutral, tetapi pertahankan style, token, spacing, icon style, dan pola komponen.
- UI harus terasa seperti product/admin tool: jelas, operasional, konsisten, dan mudah dipindai.

## 3. Source of Truth

### Visual Catalog

```text
smartclock-ai/src/pages/design-system
```

Section utama:

- Foundations
- Buttons
- Forms
- Cards
- Tables
- Charts
- Feedback
- Sidebar
- Layouts
- Icons
- Misc

### Design System Components

```text
smartclock-ai/src/components/ds
```

Layer ini berisi wrapper dan pattern siap pakai, seperti `AppShell`, `FilterBar`, `DataTable`, `StatusBadge`, `PageHeader`, dan lain-lain.

### UI Primitives

```text
smartclock-ai/src/components/ui
```

Layer ini adalah primitive shadcn/Radix. Gunakan untuk behavior dasar dan accessibility:

- Button
- Input
- Select
- Dialog
- Alert Dialog
- Popover
- Tabs
- Tooltip
- Table
- Sidebar
- Calendar
- Checkbox
- Radio
- Switch
- Skeleton
- Toast
- dan primitive lain

### Tokens

```text
smartclock-ai/src/index.css
smartclock-ai/tailwind.config.ts
```

Token visual utama berada di CSS variables dan Tailwind config.

## 4. Foundations

### Typography

Font utama:

```text
Inter
```

Weight scale:

- `400` Regular
- `500` Medium
- `600` Semibold
- `700` Bold
- `800` Extrabold
- `900` Black

Text scale dari design system:

- Heading 3XL: `text-3xl font-extrabold tracking-tight`
- Heading 2XL: `text-2xl font-extrabold`
- Heading LG: `text-lg font-bold`
- Heading Base: `text-base font-bold`
- Label SM: `text-sm font-semibold`
- Muted XS: `text-xs font-medium text-muted-foreground`
- Caption: `text-[11px] text-muted-foreground`
- Nano Label: `text-[10px] uppercase tracking-[0.15em] text-muted-foreground/50 font-bold`

Aturan:

- Gunakan `tracking-tight` hanya untuk heading atau brand title.
- Gunakan muted text untuk metadata, helper text, subtitle, dan secondary descriptions.
- Hindari font baru kecuali ada keputusan design system baru.

### Color Tokens

Token light mode:

```text
--background
--foreground
--card
--card-foreground
--popover
--popover-foreground
--primary
--primary-foreground
--secondary
--secondary-foreground
--muted
--muted-foreground
--accent
--accent-foreground
--destructive
--destructive-foreground
--border
--input
--ring
--success
--success-foreground
--warning
--warning-foreground
```

Sidebar tokens:

```text
--sidebar-background
--sidebar-foreground
--sidebar-primary
--sidebar-primary-foreground
--sidebar-accent
--sidebar-accent-foreground
--sidebar-border
--sidebar-ring
```

Aturan:

- Gunakan semantic token, bukan hardcoded warna, untuk komponen umum.
- Warna module-specific boleh muncul sebagai accent/badge/chart, bukan mengganti foundation global.
- `primary` dipakai untuk action utama, selected state, active menu, dan focus ring.
- `success`, `warning`, dan `destructive` dipakai untuk status, bukan dekorasi.

### Radius

Token radius:

```text
--radius: 0.75rem
```

Tailwind mapping:

- `rounded-lg`: `var(--radius)`
- `rounded-md`: `calc(var(--radius) - 2px)`
- `rounded-sm`: `calc(var(--radius) - 4px)`

Aturan:

- Gunakan radius dari token.
- Icon tile dan cards boleh memakai `rounded-xl` jika sudah menjadi pola di DS.
- Hindari radius ekstrem yang tidak ada di source design system.

### Motion

Animation tersedia:

- `accordion-down`
- `accordion-up`
- `fade-in`
- `slide-up`

Aturan:

- Motion dipakai untuk state change, row reveal, drawer/sheet, dialog, dan accordion.
- Jangan membuat page-load choreography baru.
- Untuk table row animation, gunakan stagger ringan seperti `DataTable`.

## 5. Icon System

Design system mendukung beberapa icon library melalui `IconLibrary`:

- Lucide
- Phosphor
- Tabler
- Heroicons

Default library:

```text
lucide
```

Komponen terkait:

```text
IconLibraryProvider
Icon
ICON_LIBRARIES
ICON_NAMES
```

Aturan:

- Gunakan Lucide sebagai default untuk Core App ERP kecuali ada kebutuhan lain.
- Gunakan ukuran umum `h-4 w-4`, `h-5 w-5`, atau ukuran yang sudah ditetapkan komponen.
- Icon-only action harus punya accessible label/title/tooltip.
- Jangan mencampur library icon dalam satu screen tanpa alasan.

## 6. Official DS Components

Komponen berikut dianggap official design system layer dari `components/ds`.

### Layouts

- `Brand`
- `IconRail`
- `GroupedSidebar`
- `AppShell`
- `Container`
- `Grid`
- `Stack`
- `Divider`
- `PageHeader`
- `SidePanel`

Usage:

- Gunakan `AppShell` untuk authenticated app/dashboard.
- Gunakan `IconRail` untuk module switching.
- Gunakan `GroupedSidebar` untuk menu dalam modul aktif.
- Gunakan `PageHeader` untuk halaman list/detail/settings.
- Gunakan `Container`, `Grid`, dan `Stack` untuk spacing yang konsisten.
- Gunakan `SidePanel` untuk detail panel atau secondary workflows.

### Navigation

- `SidebarMenuItem`
- `Pagination`
- `Breadcrumb`
- `Stepper`

Usage:

- Gunakan `Breadcrumb` pada halaman nested/detail.
- Gunakan `Pagination` pada table/list yang panjang.
- Gunakan `Stepper` untuk onboarding atau setup flow.
- Sidebar item harus konsisten antara expanded dan collapsed state.

### Buttons and Actions

- `ActionButton`
- `ActionButtonGroup`

Usage:

- Gunakan `ActionButtonGroup` untuk row action di table.
- Gunakan icon action untuk detail/edit/delete/export bila action sudah familiar.
- Untuk action penting atau destructive, gunakan label jelas, bukan hanya icon.

### Forms

- `StandardDialog`
- `ConfirmDialog`
- `SearchInput`
- `DatePicker`
- `DateRangePicker`
- `TimePicker`
- `FilterBar`
- `ActiveFilters`
- `FormHelper`
- `FormField`
- `SelectField`
- `TextareaField`
- `FileUpload`
- `RadioCardGroup`

Usage:

- Gunakan `FormField` untuk label + input + error/helper text.
- Gunakan `SelectField` daripada native browser `<select>`.
- Gunakan `FilterBar` untuk toolbar filter di table/list.
- Gunakan `ActiveFilters` untuk menampilkan filter aktif.
- Gunakan `DatePicker`, `DateRangePicker`, dan `TimePicker` untuk semua input waktu/tanggal.
- Gunakan `RadioCardGroup` untuk pilihan visual seperti module plan, setup option, atau mode.
- Gunakan `StandardDialog` untuk form modal sederhana.
- Gunakan `ConfirmDialog` untuk destructive/confirmation action.

### Cards

- `StatCard`
- `GradientCard`

Usage:

- Gunakan `StatCard` untuk KPI ringkas.
- Gunakan `GradientCard` untuk highlight yang memang perlu emphasis.
- Jangan membuat semua konten menjadi card. Gunakan card untuk grouped content, repeated items, dan dashboard summary.

### Tables

- `DataTable`

Usage:

- Gunakan `DataTable` untuk table standar dengan column definition.
- Gunakan `emptyState` slot untuk data kosong.
- Gunakan `rowKey` yang stabil.
- Gunakan `ActionButtonGroup` untuk row actions.
- Table header mengikuti `bg-muted/50` dan `font-bold`.

### Charts

- `GradientBarChart`
- `GradientLineChart`
- `DonutChart`

Usage:

- Gunakan chart untuk ringkasan data, bukan sebagai dekorasi.
- Gunakan semantic color untuk status data.
- Setiap chart harus punya title, description, dan legend bila ada lebih dari satu series.

### Feedback and Data Display

- `EmptyState`
- `OnboardingModal`
- `StatusBadge`
- `AlertBanner`
- `Tag`
- `AvatarGroup`
- `SkeletonLoader`
- `ProgressBar`
- `Timeline`
- `DescriptionList`
- `NotificationItem`

Usage:

- Gunakan `EmptyState` untuk no data, no module active, atau no permission next action.
- Gunakan `StatusBadge` untuk active, inactive, trial, expired, disabled, pending, approved, rejected.
- Gunakan `AlertBanner` untuk warning/informational system message.
- Gunakan `SkeletonLoader`, bukan spinner tengah halaman, untuk loading konten.
- Gunakan `Timeline` untuk activity/history.
- Gunakan `DescriptionList` untuk detail metadata.
- Gunakan `NotificationItem` untuk list notifikasi atau activity feed.
- Gunakan `OnboardingModal` hanya untuk first-run/setup, bukan untuk semua informasi.

## 7. Core App ERP Patterns

### App Shell Pattern

Core App harus memakai pola:

```text
AppShell
  IconRail: module switching
  GroupedSidebar: active module navigation
  Topbar: business/user/global actions
  Content: page-level UI
```

Untuk ERP:

- `IconRail` menampilkan modul aktif yang bisa diakses user.
- `GroupedSidebar` menampilkan menu dari module registry.
- `Topbar` menampilkan business aktif, user menu, notification, dan global search bila dibutuhkan.
- Page content memakai `PageHeader`.

### Module Navigation Pattern

Input:

- module registry
- module activation status
- user permissions
- active business

Output:

- module rail items
- grouped sidebar menu
- locked/empty state bila tidak punya akses

Aturan:

- Menu hanya muncul jika user punya permission.
- Modul inactive tidak muncul sebagai navigable module, atau muncul dengan locked state bila business owner perlu melihatnya.
- Future modules boleh tampil di module catalog, bukan di active module rail.

### Dashboard Pattern

Gunakan:

- `PageHeader`
- `StatCard`
- `GradientCard` bila perlu highlight
- `DataTable` untuk activity/list
- `EmptyState` untuk belum ada modul aktif
- `StatusBadge` untuk status modul

Dashboard Core App menampilkan:

- active business
- active modules
- available modules
- quick access
- basic module status

Dashboard tidak menampilkan detail business logic modul pada MVP.

### Module Activation Pattern

Gunakan:

- module card/list
- `StatusBadge`
- `StandardDialog` atau inline activation panel
- `ConfirmDialog` jika activation berdampak besar
- `AlertBanner` untuk trial/expired/disabled

Status minimum:

- active
- inactive
- trial
- expired
- disabled

### Permission and Locked State Pattern

Gunakan:

- `EmptyState` untuk permission denied dan module inactive.
- `AlertBanner` untuk warning akses.
- `StatusBadge` untuk status permission/member/module.

Locked state harus menjawab:

- apa yang terjadi
- kenapa user tidak bisa akses
- siapa yang bisa menyelesaikan
- action berikutnya bila ada

## 8. Component Usage Rules

### Use Existing Before Creating New

Sebelum membuat komponen baru, cek:

1. `components/ds`
2. `components/ui`
3. `pages/design-system`

Jika pattern sudah ada, gunakan pattern tersebut.

Jika pattern belum ada, komponen baru boleh dibuat dengan aturan:

- Dibuat di layer DS/UI package, misalnya `components/ds` atau `packages/ui`.
- Menggunakan token design system yang sudah ada.
- Mengikuti typography, spacing, radius, shadow, icon style, dan state vocabulary yang sudah ada.
- Reusable untuk lebih dari satu screen atau workflow.
- Memiliki props yang jelas dan tidak hardcoded untuk satu halaman.
- Jika membutuhkan behavior kompleks, gunakan shadcn/Radix primitive di dalam wrapper DS.
- Setelah dibuat, tambahkan ke export DS dan dokumentasikan di halaman/design-system atau dokumen ini.

Contoh yang boleh:

```text
ModuleActivationCard
BusinessSwitcher
PermissionLockedState
TenantMemberRoleSelect
```

Contoh yang tidak boleh:

```text
Dropdown manual di halaman ModuleActivationPage
Modal manual di halaman MemberPage
Card custom sekali pakai dengan warna hardcoded
Table custom satu halaman padahal DataTable cukup
```

Hierarki yang benar:

```text
Radix/shadcn primitive
  -> components/ui
    -> components/ds reusable wrapper
      -> ERP page memakai wrapper DS
```

### Native Browser Controls

Jangan pakai native browser controls untuk UI utama jika DS sudah punya primitive:

- Jangan pakai native `<select>` untuk form utama. Gunakan `SelectField` atau shadcn `Select`.
- Jangan pakai browser confirm/alert. Gunakan `ConfirmDialog` atau `AlertBanner`.
- Jangan pakai table manual untuk data utama jika `DataTable` cukup.

### Forms

Form standar:

- Label jelas.
- Helper/error text dekat field.
- Required state jelas.
- Footer action konsisten.
- Primary action di kanan.
- Cancel/secondary action sebelum primary.

### Tables

Table standar:

- Toolbar memakai `FilterBar`.
- Search memakai `SearchInput`.
- Filter aktif memakai `ActiveFilters`.
- Empty data memakai `EmptyState`.
- Row actions memakai `ActionButtonGroup`.
- Pagination memakai `Pagination`.

### Feedback

Feedback standar:

- Loading: `SkeletonLoader`.
- Empty: `EmptyState`.
- Status: `StatusBadge`.
- Warning/info: `AlertBanner`.
- Confirmation: `ConfirmDialog`.
- Notifications: `NotificationItem` atau toast/sonner.

## 9. Adoption Plan to ERP Project

### Phase 1: Document and Freeze Source

- Pakai `smartclock-ai` sebagai seed/source visual.
- Jangan redesign.
- Catat official components di dokumen ini.

### Phase 2: Extract UI Package

Target lokasi:

```text
packages/ui
```

Copy/adapt:

- `components/ui`
- `components/ds`
- `index.css` token
- `tailwind.config.ts` theme extension
- dependency icon libraries bila tetap dipakai

### Phase 3: Core App Integration

Gunakan DS untuk:

- login/register
- business setup
- app shell
- dashboard
- module list
- module activation
- member management
- locked states

### Phase 4: ERP Neutralization

Yang boleh diubah:

- copy/text domain
- module labels
- route labels
- sample data

Yang tidak boleh diubah tanpa keputusan:

- token warna utama
- typography scale
- radius
- icon style
- component behavior
- spacing pattern utama

## 10. Design QA Checklist

Untuk setiap halaman Core App:

- Apakah memakai komponen `components/ds` bila tersedia?
- Apakah token warna memakai semantic variables?
- Apakah typography mengikuti Inter scale?
- Apakah form memakai DS field/select/date/time components?
- Apakah table memakai `DataTable`, `FilterBar`, dan `ActionButtonGroup`?
- Apakah loading memakai skeleton?
- Apakah empty state punya next action yang jelas?
- Apakah permission/module locked state menjelaskan alasan?
- Apakah icon konsisten dari satu library?
- Apakah visual sudah direview manusia?

Visual/UI verification:

```text
Needs human review
```

## 11. Engineering QA Checklist

- `npm run build` berhasil.
- No console runtime error.
- Komponen interactive memakai Radix/shadcn behavior.
- Component props typed dengan TypeScript.
- Row/list memiliki stable key.
- Dialog/Popover/Select tidak terpotong container overflow.
- Button icon-only punya accessible label/title/tooltip.
- Form error state tersedia.
- Empty/loading/error states tersedia.

## 12. Current Known Notes

- `smartclock-ai` sudah memiliki halaman visual design system lengkap di `/design-system`.
- Build terbaru berhasil setelah dependency disinkronkan.
- Dev server dapat berjalan di port `5174`.
- `npm install` setelah pull terbaru mengubah `package-lock.json`; perubahan ini berasal dari sinkronisasi dependency terbaru.
- `npm audit` masih melaporkan vulnerabilities dari dependency tree. Jangan jalankan `npm audit fix --force` tanpa keputusan karena bisa mengubah dependency besar.

## 13. References

- `smartclock-ai/src/pages/design-system/index.tsx`
- `smartclock-ai/src/components/ds/index.ts`
- `smartclock-ai/src/components/ui`
- `smartclock-ai/src/index.css`
- `smartclock-ai/tailwind.config.ts`
- `docs/core-app-prd.md`
- `docs/core-app-implementation-plan.md`

# Design System Package

Status: Accepted
Sprint: Sprint 1

## Source of Truth

Visual source reference:

```text
smartclock-ai
```

Runtime package target:

```text
packages/design-system
```

## Package Layer

```text
packages/design-system/src/styles.css
packages/design-system/tailwind.preset.ts
packages/design-system/src/components/ui
packages/design-system/src/components/ds
packages/design-system/src/lib
packages/design-system/src/hooks
```

## Component Layers

| Layer | Purpose |
| --- | --- |
| `components/ui` | shadcn/Radix primitives copied from `smartclock-ai`. |
| `components/ds` | ERP-facing reusable DS wrappers copied from `smartclock-ai`. |
| `src/styles.css` | Inter font, HSL tokens, radius, sidebar tokens, base body styles. |
| `tailwind.preset.ts` | Tailwind token mapping and animation setup. |

## Import Rule

ERP app code should import DS wrappers from:

```ts
import { AppShell, PageHeader, StatCard } from "@erp/design-system";
```

Primitive shadcn components remain package-internal unless a screen needs a lower-level primitive explicitly.

## Adoption Boundary

- Do not import directly from `smartclock-ai` in Core App runtime.
- Do not redesign copied components during adoption.
- New components must be added to `packages/design-system` and follow existing token/component style.
- Visual parity requires human review.

## Sprint 1 Coverage

Completed:

- Token foundation from `smartclock-ai/src/index.css`.
- Tailwind preset from `smartclock-ai/tailwind.config.ts`.
- shadcn/Radix primitives from `smartclock-ai/src/components/ui`.
- DS wrappers from `smartclock-ai/src/components/ds`.
- Forms, tables, cards, feedback, layout, chart, navigation, and action components.
- SmartClock domain helpers such as auth, attendance, leave, and admin localStorage logic were intentionally excluded from the ERP Design System package.

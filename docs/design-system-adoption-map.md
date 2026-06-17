# Design System Adoption Map

Status: Accepted
Sprint Task: S0-FE-01

## Source Reference

The visual and component source reference remains:

```text
smartclock-ai
```

Core App adoption target:

```text
packages/design-system
```

## Adoption Rule

- Do not redesign components during adoption.
- Preserve tokens, typography, spacing, radius, icon style, and state behavior.
- Adapt product copy from SmartClock wording to ERP wording only where needed.
- New components are allowed only when the Design System does not provide the required pattern.
- New components must be reusable and live in `packages/design-system`.

## Initial Component Adoption Priority

| Priority | Component/Pattern | Source Area | Core App Usage |
| --- | --- | --- | --- |
| 1 | AppShell | `smartclock-ai/src/components/ds` | Authenticated ERP shell |
| 1 | Sidebar/Menu item | `smartclock-ai/src/components/ds` | Dynamic module navigation |
| 1 | PageHeader | `smartclock-ai/src/components/ds` | Dashboard/settings/module pages |
| 1 | Button/action patterns | `smartclock-ai/src/components/ui`, `components/ds` | Forms and actions |
| 1 | Form fields/select/dialog | `smartclock-ai/src/components/ui`, `components/ds` | Auth, business setup, activation |
| 1 | StatusBadge/Alert/EmptyState | `smartclock-ai/src/components/ds` | Locked module and empty states |
| 2 | StatCard | `smartclock-ai/src/components/ds` | Dashboard summary |
| 2 | DataTable | `smartclock-ai/src/components/ds` | Members, roles, modules |
| 2 | Filter/SearchInput | `smartclock-ai/src/components/ds` | Admin lists |
| 3 | Charts | `smartclock-ai/src/components/ds` | Later dashboard analytics |

## First Screens Needing DS

- `/login`
- `/register`
- `/app`
- `/app/modules`
- `/app/settings/business`
- `/app/settings/members`
- `/app/settings/roles`
- `/app/hris`

## Review Requirement

Visual parity with `smartclock-ai` requires human review. Automated checks cannot approve visual equivalence.

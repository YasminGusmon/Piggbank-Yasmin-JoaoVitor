---
name: Piggbank Modal Design Tokens
source: src/app/globals.css
design_principle: Use semantic CSS variables and Tailwind token utilities from the app theme. Do not hardcode colors in components.
colors:
  background:
    token: var(--background)
    utility: bg-background
    light: oklch(1 0 0)
    dark: oklch(0.145 0 0)
  foreground:
    token: var(--foreground)
    utility: text-foreground
    light: oklch(0.145 0 0)
    dark: oklch(0.985 0 0)
  card:
    token: var(--card)
    utility: bg-card
    light: oklch(1 0 0)
    dark: oklch(0.205 0 0)
  card-foreground:
    token: var(--card-foreground)
    utility: text-card-foreground
    light: oklch(0.145 0 0)
    dark: oklch(0.985 0 0)
  popover:
    token: var(--popover)
    utility: bg-popover
    light: oklch(1 0 0)
    dark: oklch(0.205 0 0)
  popover-foreground:
    token: var(--popover-foreground)
    utility: text-popover-foreground
    light: oklch(0.145 0 0)
    dark: oklch(0.985 0 0)
  primary:
    token: var(--primary)
    utility: bg-primary
    light: oklch(0.205 0 0)
    dark: oklch(0.922 0 0)
  primary-foreground:
    token: var(--primary-foreground)
    utility: text-primary-foreground
    light: oklch(0.985 0 0)
    dark: oklch(0.205 0 0)
  secondary:
    token: var(--secondary)
    utility: bg-secondary
    light: oklch(0.97 0 0)
    dark: oklch(0.269 0 0)
  secondary-foreground:
    token: var(--secondary-foreground)
    utility: text-secondary-foreground
    light: oklch(0.205 0 0)
    dark: oklch(0.985 0 0)
  muted:
    token: var(--muted)
    utility: bg-muted
    light: oklch(0.97 0 0)
    dark: oklch(0.269 0 0)
  muted-foreground:
    token: var(--muted-foreground)
    utility: text-muted-foreground
    light: oklch(0.556 0 0)
    dark: oklch(0.708 0 0)
  accent:
    token: var(--accent)
    utility: bg-accent
    light: oklch(0.97 0 0)
    dark: oklch(0.269 0 0)
  accent-foreground:
    token: var(--accent-foreground)
    utility: text-accent-foreground
    light: oklch(0.205 0 0)
    dark: oklch(0.985 0 0)
  destructive:
    token: var(--destructive)
    utility: text-destructive
    light: oklch(0.577 0.245 27.325)
    dark: oklch(0.704 0.191 22.216)
  border:
    token: var(--border)
    utility: border-border
    light: oklch(0.922 0 0)
    dark: oklch(1 0 0 / 10%)
  input:
    token: var(--input)
    utility: border-input
    light: oklch(0.922 0 0)
    dark: oklch(1 0 0 / 15%)
  ring:
    token: var(--ring)
    utility: ring-ring
    light: oklch(0.708 0 0)
    dark: oklch(0.556 0 0)
radii:
  base:
    token: var(--radius)
    value: 0.625rem
    utility: rounded-lg
  sm:
    token: calc(var(--radius) * 0.6)
    utility: rounded-sm
  md:
    token: calc(var(--radius) * 0.8)
    utility: rounded-md
  lg:
    token: var(--radius)
    utility: rounded-lg
  xl:
    token: calc(var(--radius) * 1.4)
    utility: rounded-xl
  2xl:
    token: calc(var(--radius) * 1.8)
    utility: rounded-2xl
  3xl:
    token: calc(var(--radius) * 2.2)
    utility: rounded-3xl
  4xl:
    token: calc(var(--radius) * 2.6)
    utility: rounded-4xl
typography:
  font-sans:
    token: var(--font-sans)
    utility: font-sans
  font-heading:
    token: var(--font-heading)
    utility: font-heading
spacing:
  modal-padding: 24px
  field-gap: 8px
  stack-gap: 16px
  action-gap: 12px
  mobile-margin: 16px
---

## Design System Alignment

This modal must follow the semantic theme declared in `src/app/globals.css`.
Components should use Tailwind token utilities such as `bg-card`,
`text-foreground`, `border-border`, `bg-muted`, `text-muted-foreground`,
`bg-primary`, and `text-primary-foreground`.

Do not hardcode color values such as hex colors, RGB values, or copied Stitch
palette values in React components. If a visual choice is needed, map it to an
existing token from `globals.css` first.

## Color Usage

- Page overlay: use `bg-black/40` only for modal backdrop opacity. This is an
  interaction overlay, not a brand color.
- Modal surface: use `bg-card` and `text-card-foreground` or `text-foreground`.
- Dividers and outlines: use `border-border`.
- Form controls: use `bg-background`, `border-border`, `text-foreground`, and
  `placeholder:text-muted-foreground`.
- Primary action: use the shared `Button` default variant, which maps to
  `bg-primary text-primary-foreground`.
- Secondary action: use the shared `Button` secondary or outline variant, which
  maps to `bg-secondary text-secondary-foreground` or tokenized borders.
- Validation and errors: use `text-destructive`, `border-destructive`, and
  `ring-destructive` states when available.

## Typography

The app exposes `--font-sans` and `--font-heading` through `@theme inline`.
Use existing text utilities instead of custom font declarations.

- Modal title: `text-xl font-semibold leading-7 text-foreground`.
- Field label: `text-sm font-medium text-foreground`.
- Helper or validation text: `text-xs text-muted-foreground` or
  `text-xs text-destructive`.
- Button text: use the shared `Button` component sizing and weight.

## Layout And Spacing

The modal should use a simple, dense SaaS layout:

- Width: `w-full max-w-[560px]`.
- Outer margin on small screens: `p-4` on the overlay.
- Modal body padding: `px-6 py-6`.
- Header and footer padding: `px-6 py-5`.
- Field stack gap: `space-y-4`.
- Label-to-control gap: `gap-2`.
- Footer actions gap: `gap-3`.

Use a mostly single-column form layout for the new transaction flow, with the
final `Categoria` and `Descrição` fields sharing a two-column row on desktop.

## Elevation And Shape

Use tokenized surfaces and borders:

- Modal container: `rounded-lg border border-border bg-card shadow-xl`.
- Input/select controls: `rounded-lg border border-border bg-background`.
- Segmented control container: `rounded-lg bg-muted p-1`.
- Selected segment: `rounded-md bg-card text-foreground shadow-sm`.
- Unselected segment: `bg-transparent text-muted-foreground`.

The base radius comes from `--radius: 0.625rem`; prefer `rounded-lg` for modal,
buttons, and inputs unless a smaller nested radius is needed.

## Modal Anatomy

The New Transaction modal should be structured as:

1. Overlay with centered dialog and `bg-black/40`.
2. Header with title on the left and close icon button on the right.
3. Body with fields in this order: `Tipo`, `Valor`, `Data`, then a final row
   with `Categoria` and `Descrição`.
4. Footer with `Cancelar` and `Salvar` actions aligned to the right on desktop.

The component should continue to reuse project components from
`src/components/ui`, especially `Button`, `Input`, and `Select`.

## Accessibility

- Dialog must expose `role="dialog"`, `aria-modal="true"`, and
  `aria-labelledby`.
- Labels must be associated with their controls using `htmlFor` and `id`.
- The type selector should expose pressed state with `aria-pressed`.
- The amount field must validate values greater than zero and expose
  `aria-invalid` plus a descriptive error message when invalid.
- Escape should close the modal.

# Layout System

## 1. Purpose

The DC-UI Layout System defines the structural dimension and sizing foundations used across the library, establishing consistent maximum widths, panel dimensions, and overlay proportions for layout primitives, components, and interface compositions.

It centers on **Semantic Layout Tokens**, which define the official structural sizing contract consumed by DC-UI layouts and overlay components while abstracting layout geometry from raw measurements.

The layout system supports responsive behavior through semantic tokens that adapt to viewport width without requiring separate mobile and desktop token names.

Unlike typography tokens, semantic layout values may change across responsive breakpoints to prevent viewport overflow and accommodate different layout constraints.

Consumers can override, replace, or ignore any layout token without modifying package files.

### Core Principles

- Structural clarity and overflow prevention guide layout token definitions.
- Components and layout primitives must consume semantic layout tokens rather than hardcoded dimensions.
- Semantic tokens represent structural roles rather than rigid pixel measurements.
- Responsive adaptation is centralized in token definitions and responsive component rules rather than duplicated ad-hoc values.
- Layout tokens may optionally reference primitive spacing tokens (such as `--dc-space-*`) when structural sizes align with the spacing scale, or define dedicated structural values when they do not.
- Layout tokens remain independent of color themes and appearances unless explicitly overridden.
- Consumers can customize layout dimensions without modifying package files.
- The addition of new layout tokens should be driven by recurring structural requirements rather than isolated use cases.

---

## 2. Semantic Layout Tokens

**Source:** `src/styles/tokens/layout.css`

Semantic layout tokens represent structural sizing decisions—such as content widths, navigation dimensions, and overlay boundaries—consumed by DC-UI layouts and components.

Because layout tokens describe structural roles rather than raw values, their definitions can adapt across breakpoints while preserving a consistent public token API.

### 2.1 Semantic Token Reference

DC-UI initially defines seven semantic layout tokens:

| Token                          | Purpose                                                |
| ------------------------------ | ------------------------------------------------------ |
| `--dc-layout-content-max`      | Maximum width for primary content areas.               |
| `--dc-layout-container-max`    | Maximum width for internal containers.                 |
| `--dc-layout-sidebar-width`    | Standard width for a sidebar region.                   |
| `--dc-layout-header-height`    | Standard height for a top header bar.                  |
| `--dc-layout-navigation-width` | Standard width for a lateral navigation rail or panel. |
| `--dc-layout-modal-max`        | Maximum width for modal dialogs.                       |
| `--dc-layout-drawer-width`     | Standard width for slide-over drawers.                 |

Additional semantic layout tokens may be introduced as recurring layout patterns emerge across components and page structures.

### 2.2 Responsive Values

Semantic layout tokens are defined using CSS custom properties and adapt their values according to viewport width.

The initial responsive configuration establishes two viewport ranges:

| Breakpoint Range            | Behavior                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mobile (below `768px`)      | Mobile-safe structural values for elements active on narrow viewports; desktop-only structural widths are omitted or constrained to fit small screens. |
| Desktop (`768px` and above) | Full desktop structural dimensions and maximum widths.                                                                                                 |

The `768px` breakpoint represents an initial DC-UI convention rather than a universal device classification.

Components consume the same semantic token names regardless of the active viewport, adapting how they apply them when moving between mobile and desktop layouts.

### 2.3 Mobile Defaults

Below the `768px` breakpoint, `:root` defines only the layout tokens that make practical sense on narrow viewports—avoiding fixed desktop widths that could exceed small screens (such as `360px`–`390px`) or cause horizontal overflow.

| Token                       | Mobile Value                      | Notes                                                                   |
| --------------------------- | --------------------------------- | ----------------------------------------------------------------------- |
| `--dc-layout-header-height` | `var(--dc-space-16)` (`4rem`)     | Keeps top bar height consistent or adjustable for compact viewports.    |
| `--dc-layout-modal-max`     | `calc(100vw - var(--dc-space-8))` | Prevents modals from exceeding viewport width with side breathing room. |
| `--dc-layout-drawer-width`  | `100%`                            | Allows drawers to span full mobile width unless constrained further.    |

Tokens such as `--dc-layout-content-max`, `--dc-layout-container-max`, `--dc-layout-sidebar-width`, and `--dc-layout-navigation-width` are intentionally omitted from the base mobile `:root` block when layout components apply desktop structural constraints only at or above `768px` (or provide explicit mobile fallbacks in component styles).

### 2.4 Desktop Overrides

Starting at `768px`, semantic layout tokens define the full desktop structural dimensions:

| Token                          | Desktop Value                 |
| ------------------------------ | ----------------------------- |
| `--dc-layout-content-max`      | `80rem`                       |
| `--dc-layout-container-max`    | `72rem`                       |
| `--dc-layout-sidebar-width`    | `18rem`                       |
| `--dc-layout-header-height`    | `var(--dc-space-16)` (`4rem`) |
| `--dc-layout-navigation-width` | `16rem`                       |
| `--dc-layout-modal-max`        | `36rem`                       |
| `--dc-layout-drawer-width`     | `28rem`                       |

### 2.5 Semantic Token Rules

- Components and layout primitives must consume semantic layout tokens rather than hardcoded dimension values.
- Layout tokens may reference primitive spacing tokens (`var(--dc-space-*)`) when an exact match exists, or use dedicated length values (`rem`, `%`, `calc(...)`) when no primitive spacing token matches the structural dimension.
- Using `max-width` with `100%` (or viewport-safe calculations) is preferred over rigid `width` on narrow viewports to prevent horizontal overflow.
- Responsive changes must be centralized in layout token definitions and responsive layout rules rather than duplicated inconsistently across components.
- Adding, renaming, or removing public layout tokens must be treated as an API change.

---

## 3. Responsive Behavior and Customization

**Source:** `src/styles/tokens/layout.css`

Semantic layout tokens are responsive by default. Mobile values are declared in `:root`, and desktop values are applied within `@media (min-width: 768px)`.

### 3.1 Responsive Configuration

```css
/**
 * DC-UI — Layout Tokens
 *
 * Semantic layout tokens define structural dimensions and max-widths
 * consumed by DC-UI layouts and overlay components.
 *
 * Semantic values adapt across responsive breakpoints.
 */

/* =========================================================
   Semantic Layout — Mobile (default)
   ========================================================= */

:root {
  --dc-layout-header-height: var(--dc-space-16);
  --dc-layout-modal-max: calc(100vw - var(--dc-space-8));
  --dc-layout-drawer-width: 100%;
}

/* =========================================================
   Semantic Layout — Desktop
   ========================================================= */

@media (min-width: 768px) {
  :root {
    --dc-layout-content-max: 80rem;
    --dc-layout-container-max: 72rem;
    --dc-layout-sidebar-width: 18rem;
    --dc-layout-header-height: var(--dc-space-16);
    --dc-layout-navigation-width: 16rem;
    --dc-layout-modal-max: 36rem;
    --dc-layout-drawer-width: 28rem;
  }
}
```

### 3.2 Referencing Primitive Spacing Tokens

Importing or ordering `./spacing.css` before `./layout.css` allows layout tokens to reference `--dc-space-*` tokens where values align (for example, `var(--dc-space-16)` for `4rem` or `var(--dc-space-8)` for `2rem`).

- If `./spacing.css` is already imported earlier in the token entrypoint (`src/styles/tokens/index.css`), `var(--dc-space-*)` tokens are available without duplicating imports.
- If `src/styles/tokens/layout.css` is imported standalone in a context that might not load `spacing.css` first, `@import "./spacing.css";` (or explicit `rem` fallbacks in `var(...)`) prevents unresolved custom property references.

### 3.3 Customizing Layout Tokens

Consumers can override any layout token in their own stylesheet. Custom declarations must be loaded after DC-UI stylesheets to ensure cascade precedence:

```css
:root {
  --dc-layout-modal-max: calc(100vw - var(--dc-space-6));
}

@media (min-width: 768px) {
  :root {
    --dc-layout-content-max: 84rem;
    --dc-layout-container-max: 76rem;
    --dc-layout-sidebar-width: 20rem;
    --dc-layout-navigation-width: 17rem;
    --dc-layout-modal-max: 40rem;
    --dc-layout-drawer-width: 30rem;
  }
}
```

### 3.4 Responsive Customization

Consumers can adjust the `768px` breakpoint convention in their own overrides or introduce additional breakpoints to match their application's grid system while preserving the `--dc-layout-*` token API.

### 3.5 Future Container-Based Responsiveness

The initial layout system uses viewport-based media queries. As components evolve, container queries may be evaluated for nested or embedded panels whose dimensions respond to a parent container rather than the full viewport.

Container-based sizing is not part of the initial layout token contract.

---

## 4. Layout System Architecture

The layout system follows this dependency direction:

```text
Primitive Spacing Tokens (Optional Reference)
       |
       | Referenced where values align
       v
Semantic Layout Tokens (src/styles/tokens/layout.css)
       |
       | Adapt across responsive breakpoints
       v
Responsive Layout Values
       |
       | Consumed by
       v
DC-UI Layout & Overlay Components

```

Primitive spacing tokens optionally supply aligned spatial increments.

Semantic layout tokens define the public structural API consumed by layout and overlay components.

Responsive rules adapt dimensions across viewports while keeping token names consistent.

---

## 5. Integration with the Token Entry Point

**Source:** `src/styles/tokens/index.css`

The layout stylesheet is imported alongside the color, typography, and spacing token definitions:

```css
/* src/styles/tokens/index.css */

@import "./colors.css";
@import "./typography.css";
@import "./spacing.css";
@import "./layout.css";
```

This ensures layout tokens are registered through the standard DC-UI token entry point and are available to components and consumers.

Layout tokens remain independent of color themes, appearances, and typography definitions unless explicitly overridden.

---

## 6. Design Decisions and Future Considerations

The initial layout system establishes a compact, mobile-safe foundation designed to prevent overflow on narrow screens while providing clear structural proportions on desktop:

- **Mobile-appropriate token scope:** Tokens that only apply to desktop structures or would exceed mobile viewport widths are not forced into narrow-screen defaults when unnecessary.
- **Selective primitive spacing reuse:** Tokens reference `--dc-space-*` when exact scale matches exist (such as `4rem` / `--dc-space-16`) and use explicit structural lengths (`80rem`, `72rem`, `18rem`, `16rem`, `36rem`, `28rem`, `100%`, `calc(...)`) where layout proportions differ from spacing increments.
- **Overflow-safe mobile sizing:** Wide desktop dimensions like `80rem` (`1280px`) or `28rem` (`448px`) are paired with responsive rules and mobile-friendly values (`100%` or viewport-relative constraints) so small viewports never suffer unintended horizontal scrolling.
- **Consumer flexibility:** Consumers can override individual layout tokens or breakpoints without modifying DC-UI package files.
- **Future extensibility:** Additional structural tokens or container-query patterns may be introduced as real component and layout requirements mature.

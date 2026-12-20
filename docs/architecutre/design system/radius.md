# Radius System

## 1. Purpose

The DC-UI Radius System defines the corner-rounding foundations used across the library, establishing consistent curvature, visual hierarchy, and edge treatment for primitives, components, and overlay compositions.

It is organized into two main layers:

- **Primitive Radius Tokens:** raw corner-radius values that provide a shared reference scale for rounding elements across the interface.
- **Semantic Radius Tokens:** contextual radius values that define the official corner-rounding contract consumed by DC-UI components, including specialized definitions for edge-anchored overlays such as sheets and drawers.

Unlike typography tokens, semantic radius values may include directional shorthand tokens or adapt to overlay anchoring so that edges connected to the viewport do not create awkward gaps or unintended rounding.

Consumers can override, replace, or ignore any radius value without modifying package files.

### Core Principles

- Visual restraint and proportional balance guide radius definitions across the library.
- Primitive tokens provide a shared reference scale without imposing rigid usage constraints.
- Components must consume semantic radius tokens rather than hardcoded values or primitive radius tokens directly.
- Semantic tokens represent contextual component roles rather than arbitrary pixel measurements.
- Edge-anchored overlays must avoid rounding on sides connected to the viewport edge.
- Radius tokens remain independent of color themes and appearances unless explicitly overridden.
- Consumers can customize radius values without modifying package files.
- The addition of new semantic tokens should be driven by recurring component requirements rather than isolated use cases.

---

## 2. Primitive Radius Tokens

**Source:** `src/foundations/tokens/radius.css`

Primitive radius tokens represent raw corner-rounding values organized into a compact scale from sharp corners to full pills or circles.

They provide a shared reference system for defining consistent curvature across the library without prescribing component-specific roles.

### 2.1 Radius Scale

DC-UI defines seven primitive radius tokens, ranging from `0` to `9999px`.

Values in `rem` scale with the root font size for accessibility, while `9999px` provides full pill or circular rounding without requiring dynamic dimensions.

| Token              | Value     | Equivalent (`16px` root) | Typical Reference                   |
| ------------------ | --------- | ------------------------ | ----------------------------------- |
| `--dc-radius-none` | `0`       | `0px`                    | Sharp corners / anchored edges      |
| `--dc-radius-sm`   | `0.25rem` | `4px`                    | Subtle rounding / controls          |
| `--dc-radius-md`   | `0.5rem`  | `8px`                    | Balanced default / inputs and cards |
| `--dc-radius-lg`   | `0.75rem` | `12px`                   | Surfaces / popovers                 |
| `--dc-radius-xl`   | `1rem`    | `16px`                   | Modals / panels                     |
| `--dc-radius-2xl`  | `1.5rem`  | `24px`                   | Sheets / broad surfaces             |
| `--dc-radius-full` | `9999px`  | `9999px`                 | Pill / circle                       |

The scale avoids micro-increments like `2px` or `6px` in the base scale to prevent near-identical steps, while capping at `1.5rem` (`24px`) before `9999px` so standard components maintain balanced proportions without excessive rounding.

### 2.2 Primitive Token Rules

- Radius tokens in `rem` must remain in `rem` units; `--dc-radius-none` remains `0`, and `--dc-radius-full` remains `9999px`.
- Primitive tokens are optional reference values and are not mandatory component dependencies.
- Components must not consume primitive radius tokens directly as their official radius contract.
- New primitive values should preserve the progression and proportionality of the existing scale.
- Primitive tokens must not introduce contextual or component-specific naming.

---

## 3. Semantic Radius Tokens

**Source:** `src/foundations/tokens/radius.css`

Semantic radius tokens represent contextual corner-rounding decisions consumed by DC-UI components.

Unlike primitive tokens, semantic tokens describe the structural or interactive role of a component rather than a raw curvature step.

### 3.1 Semantic Token Reference

DC-UI initially defines eleven semantic radius tokens, covering standard components as well as edge-anchored overlays:

| Token                      | Purpose                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `--dc-radius-control`      | Corner radius for compact interactive controls such as buttons, checkboxes, and switches.           |
| `--dc-radius-field`        | Corner radius for form fields such as inputs, selects, and textareas.                               |
| `--dc-radius-card`         | Corner radius for cards and grouped content surfaces.                                               |
| `--dc-radius-popover`      | Corner radius for popovers, dropdowns, and floating menus.                                          |
| `--dc-radius-dialog`       | Corner radius for centered modals and dialogs.                                                      |
| `--dc-radius-sheet`        | Base corner radius for sheets and expansive surfaces.                                               |
| `--dc-radius-badge`        | Corner radius for badges, status pills, and tags.                                                   |
| `--dc-radius-avatar`       | Corner radius for avatars and circular or pill media.                                               |
| `--dc-radius-sheet-bottom` | Four-corner radius for bottom-anchored sheets, keeping bottom corners flat against the screen edge. |
| `--dc-radius-sheet-top`    | Four-corner radius for top-anchored sheets, keeping top corners flat against the screen edge.       |
| `--dc-radius-drawer-right` | Four-corner radius for right-anchored drawers, keeping right corners flat against the screen edge.  |
| `--dc-radius-drawer-left`  | Four-corner radius for left-anchored drawers, keeping left corners flat against the screen edge.    |

Additional semantic radius tokens may be introduced as recurring component patterns emerge.

### 3.2 Default Semantic Mappings

The default semantic tokens map to the primitive scale as follows:

| Token                 | Default Value           |
| --------------------- | ----------------------- |
| `--dc-radius-control` | `var(--dc-radius-sm)`   |
| `--dc-radius-field`   | `var(--dc-radius-md)`   |
| `--dc-radius-card`    | `var(--dc-radius-md)`   |
| `--dc-radius-popover` | `var(--dc-radius-lg)`   |
| `--dc-radius-dialog`  | `var(--dc-radius-xl)`   |
| `--dc-radius-sheet`   | `var(--dc-radius-2xl)`  |
| `--dc-radius-badge`   | `var(--dc-radius-full)` |
| `--dc-radius-avatar`  | `var(--dc-radius-full)` |

### 3.3 Edge-Anchored Overlay Tokens

When a sheet or drawer is anchored to an edge of the viewport, rounding the edge that touches the viewport can leave visual gaps or awkward transitions. DC-UI provides explicit shorthand tokens for directional anchoring:

| Token                      | Default Value                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| `--dc-radius-sheet-bottom` | `var(--dc-radius-sheet) var(--dc-radius-sheet) var(--dc-radius-none) var(--dc-radius-none)` |
| `--dc-radius-sheet-top`    | `var(--dc-radius-none) var(--dc-radius-none) var(--dc-radius-sheet) var(--dc-radius-sheet)` |
| `--dc-radius-drawer-right` | `var(--dc-radius-sheet) var(--dc-radius-none) var(--dc-radius-none) var(--dc-radius-sheet)` |
| `--dc-radius-drawer-left`  | `var(--dc-radius-none) var(--dc-radius-sheet) var(--dc-radius-sheet) var(--dc-radius-none)` |

If an expandable sheet or drawer reaches a full-screen or full-edge state where all edges meet the viewport boundary, components can reset `border-radius` to `var(--dc-radius-none)`.

### 3.4 Semantic Token Rules

- Components must consume semantic radius tokens rather than primitive radius tokens or hardcoded values.
- Semantic tokens may reference primitive tokens, other semantic tokens, or compound CSS shorthand values.
- Edge-anchored overlays must keep corners touching the viewport edge set to `var(--dc-radius-none)` unless intentionally styled otherwise.
- Adding, renaming, or removing public semantic radius tokens must be treated as an API change.

---

## 4. Customization and Overlay Behavior

**Source:** `src/foundations/tokens/radius.css`

Radius tokens are defined in `:root` and remain independent of color themes and appearances by default.

### 4.1 Customizing Radius Tokens

Consumers can override any primitive or semantic radius token in their own stylesheet. Custom declarations must be loaded after DC-UI stylesheets to ensure cascade precedence:

```css
:root {
  /* Primitive overrides */
  --dc-radius-md: 0.375rem;
  --dc-radius-xl: 1.25rem;

  /* Semantic overrides */
  --dc-radius-control: var(--dc-radius-md);
  --dc-radius-card: var(--dc-radius-lg);
}
```

### 4.2 Customizing Edge-Anchored Overlays

Because `--dc-radius-sheet-bottom`, `--dc-radius-sheet-top`, `--dc-radius-drawer-right`, and `--dc-radius-drawer-left` reference `--dc-radius-sheet`, updating `--dc-radius-sheet` automatically updates the unanchored corners of those overlays:

```css
:root {
  --dc-radius-sheet: var(--dc-radius-xl);
}
```

Consumers can also override an individual directional token directly when a specific anchored surface needs a distinct curvature.

---

## 5. Radius System Architecture

The radius system follows this dependency direction:

```text
Primitive Radius Tokens (src/foundations/tokens/radius.css)
       |
       | Provide reference values for
       v
Semantic Radius Tokens (Including Edge-Anchored Overlays)
       |
       | Consumed by
       v
DC-UI Components

```

Primitive radius tokens establish a shared rounding scale.

Semantic radius tokens define the public rounding API consumed by components, including directional shorthands for edge-anchored overlays.

Components consume semantic radius tokens exclusively, keeping curvature consistent while allowing downstream design systems to customize rounding without modifying component styles.

---

## 6. Integration with the Token Entry Point

**Source:** `src/foundations/tokens/index.css`

The radius stylesheet is imported alongside the color, typography, spacing, and layout token definitions:

```css
/* src/foundations/tokens/index.css */

@import "./colors.css";
@import "./typography.css";
@import "./spacing.css";
@import "./layout.css";
@import "./radius.css";
```

This ensures radius tokens are registered through the standard DC-UI token entry point and are available to components and consumers.

Radius tokens remain independent of color themes, appearances, and typography definitions unless explicitly overridden.

---

## 7. Design Decisions and Future Considerations

The initial radius system establishes a compact, restrained foundation tailored to DC-UI's editorial and accessible visual direction:

- **Streamlined primitive scale:** Seven steps from `0` to `9999px` (with `24px` / `1.5rem` as the upper `rem` step) avoid subtle micro-differences while preventing excessive rounding on standard UI elements.
- **Semantic abstraction:** Semantic tokens map component roles to primitive values so visual styles can evolve without changing component code.
- **Edge-aware overlays:** Dedicated directional tokens (`--dc-radius-sheet-bottom`, `--dc-radius-sheet-top`, `--dc-radius-drawer-right`, `--dc-radius-drawer-left`) prevent viewport-connected edges from looking detached or misshaped.
- **Consumer flexibility:** Consumers can override primitive tokens, semantic tokens, or directional overlay tokens independently.
- **Future extensibility:** Additional semantic tokens or state-specific overlay rules (such as expanded or docked states) may be introduced as component implementations mature.

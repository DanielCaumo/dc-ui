# Elevation & Shadow System

## 1. Purpose

The DC-UI Elevation & Shadow System defines the spatial depth, stacking order, and surface shadow foundations used across the library, establishing clear visual hierarchy and predictable layering for primitives, components, and floating overlays.

It is organized across two complementary layers:

- **Elevation & Shadow Contracts (`src/foundations/tokens/elevation.css`):** defines stacking layer tokens (`z-index`) and establishes the shadow token contract (`--dc-shadow-*`) with neutral fallback values.
- **Appearance-Aware Shadow Definitions (`src/foundations/themes/*.css`):** defines concrete outer and inset shadow values per `appearance` (`light` and `dark`) within theme stylesheets so depth adapts naturally to light and dark surfaces.

Unlike typography or spacing tokens, concrete shadow values vary across `appearance` modes (`light` and `dark`) to preserve legible depth and surface separation under different luminance conditions.

Consumers can override, replace, or ignore any elevation or shadow token without modifying package files.

### Core Principles

- Coherent lighting and predictable stacking order guide elevation and shadow definitions.
- Components must consume elevation (`--dc-z-*`) and shadow (`--dc-shadow-*`) tokens rather than arbitrary `z-index` numbers or hardcoded `box-shadow` declarations.
- Stacking layers (`z-index`) remain in `elevation.css`, while concrete shadow values are authored per appearance inside theme stylesheets.
- Outer shadows follow a consistent light direction, while inset shadows project in the opposing recessed sense to convey sunken or well surfaces.
- Consumers can customize elevations and shadows without modifying package files.
- The addition of new elevation or shadow tokens should be driven by recurring layering and surface requirements rather than isolated use cases.

---

## 2. Elevation Tokens (Stacking Layers)

**Source:** `src/foundations/tokens/elevation.css`

Elevation stacking tokens define ordered `z-index` tiers for layout planes, sticky elements, and floating overlays, preventing arbitrary `z-index` values across components.

### 2.1 Stacking Scale

DC-UI defines eight semantic stacking tokens:

| Token            | Default Value | Typical Layer Usage                                  |
| ---------------- | ------------- | ---------------------------------------------------- |
| `--dc-z-base`    | `0`           | Default document flow and baseline surfaces.         |
| `--dc-z-raised`  | `10`          | Slightly lifted elements within a local context.     |
| `--dc-z-sticky`  | `20`          | Sticky headers, toolbars, or pinned section bars.    |
| `--dc-z-overlay` | `40`          | Backdrop scrims behind drawers, sheets, and modals.  |
| `--dc-z-drawer`  | `50`          | Slide-over drawers and anchored sheets.              |
| `--dc-z-modal`   | `60`          | Centered modal dialogs above backdrops and drawers.  |
| `--dc-z-popover` | `70`          | Floating popovers, dropdown menus, and tooltips.     |
| `--dc-z-toast`   | `80`          | Top-level notifications and transient status toasts. |

### 2.2 Elevation Token Rules

- Stacking tokens must use unitless integers in `elevation.css`.
- Components must consume `--dc-z-*` tokens for stacking contexts rather than hardcoded `z-index` numbers.
- Relative ordering between `--dc-z-overlay`, `--dc-z-drawer`, `--dc-z-modal`, `--dc-z-popover`, and `--dc-z-toast` must remain clear and predictable.
- Adding, renaming, or removing public `--dc-z-*` tokens must be treated as an API change.

---

## 3. Shadow Tokens & Appearance Variants

**Sources:** `src/foundations/tokens/elevation.css` (fallbacks) and `src/foundations/themes/dc.css` (appearance variants)

Shadow tokens define outer depth projections (`none`, `sm`, `md`, `lg`) and a recessed inner shadow (`inset`) so surfaces communicate elevation above the plane or indentation below it.

### 3.1 Shadow Token Reference

DC-UI defines five semantic shadow tokens:

| Token               | Role                   | Typical Usage                                                                  |
| ------------------- | ---------------------- | ------------------------------------------------------------------------------ |
| `--dc-shadow-none`  | Flat / no shadow       | Flat surfaces, inline containers, or reset states.                             |
| `--dc-shadow-sm`    | Subtle outer shadow    | Compact raised controls, subtle cards, or light separation.                    |
| `--dc-shadow-md`    | Medium outer shadow    | Floating cards, dropdowns, or elevated panels.                                 |
| `--dc-shadow-lg`    | Prominent outer shadow | Modals, dialogs, drawers, or high-elevation overlays.                          |
| `--dc-shadow-inset` | Recessed inner shadow  | Sunken wells, recessed surfaces, or pressed/inset states opposing outer light. |

### 3.2 Directional Consistency (Outer vs. Inset)

Rather than creating arbitrary directional variants for every side, DC-UI enforces a single consistent light direction:

- **Outer shadows (`sm`, `md`, `lg`):** project downward (`+y`) as if illuminated from above, keeping depth uniform across components.
- **Inset shadow (`inset`):** projects in the opposing recessed sense (`inset 0 2px 4px` / dark-mode adjustment) so sunken elements read naturally as indented rather than randomly skewed.

### 3.3 Appearance-Based Definitions (`light` and `dark`)

Because light and dark surfaces behave differently under shadow and contrast, concrete `--dc-shadow-*` tokens are declared per appearance (`[data-dc-appearance="light"]` and `[data-dc-appearance="dark"]`) within theme stylesheets, with neutral fallbacks in `src/foundations/tokens/elevation.css`:

```css
/* src/foundations/themes/dc.css */

[data-dc-theme="dc"][data-dc-appearance="light"] {
  --dc-shadow-none: none;
  --dc-shadow-sm: 0 1px 2px 0 rgb(36 36 31 / 0.06);
  --dc-shadow-md:
    0 4px 10px -2px rgb(36 36 31 / 0.08), 0 2px 4px -2px rgb(36 36 31 / 0.05);
  --dc-shadow-lg:
    0 12px 24px -6px rgb(36 36 31 / 0.12), 0 4px 8px -4px rgb(36 36 31 / 0.06);
  --dc-shadow-inset: inset 0 2px 4px 0 rgb(36 36 31 / 0.08);
}

[data-dc-theme="dc"][data-dc-appearance="dark"] {
  --dc-shadow-none: none;
  --dc-shadow-sm:
    0 1px 2px 0 rgb(0 0 0 / 0.35), inset 0 1px 0 0 rgb(250 250 247 / 0.04);
  --dc-shadow-md:
    0 6px 14px -2px rgb(0 0 0 / 0.45), inset 0 1px 0 0 rgb(250 250 247 / 0.05);
  --dc-shadow-lg:
    0 16px 32px -6px rgb(0 0 0 / 0.6), inset 0 1px 0 0 rgb(250 250 247 / 0.06);
  --dc-shadow-inset: inset 0 2px 5px 0 rgb(0 0 0 / 0.45);
}
```

In `dark` appearance, combining deeper shadows with a subtle top inner highlight (`inset 0 1px 0 ...`) helps separate elevated surfaces from dark backgrounds without harsh outer halos.

### 3.4 Shadow Token Rules

- Components must consume `--dc-shadow-*` tokens rather than hardcoded `box-shadow` values.
- Theme stylesheets must define appearance-aware `--dc-shadow-*` values for supported `light` and `dark` appearances.
- Adding, renaming, or removing public `--dc-shadow-*` tokens must be treated as an API change.

---

## 4. Customization

**Sources:** `src/foundations/tokens/elevation.css` and `src/foundations/themes/*.css`

Consumers can customize stacking layers in `elevation.css` tokens or override shadow values per appearance in their theme or consumer stylesheets loaded after DC-UI styles:

```css
:root {
  --dc-z-modal: 90;
  --dc-z-popover: 100;
  --dc-z-toast: 110;
}

[data-dc-theme="dc"][data-dc-appearance="light"] {
  --dc-shadow-md: 0 6px 16px -4px rgb(36 36 31 / 0.1);
  --dc-shadow-inset: inset 0 2px 5px 0 rgb(36 36 31 / 0.1);
}
```

---

## 5. Elevation & Shadow Architecture

The elevation and shadow system follows this dependency direction:

```text
Stacking & Shadow Fallback Tokens (src/foundations/tokens/elevation.css)
       |
       | Overridden per appearance by
       v
Theme Appearance Definitions (src/foundations/themes/dc.css — light / dark)
       |
       | Consumed by
       v
DC-UI Components

```

`elevation.css` provides the stacking hierarchy (`--dc-z-*`) and baseline shadow fallbacks.

Theme stylesheets supply appearance-specific outer and inset shadows (`--dc-shadow-*`) aligned with the theme's color palette and surface luminance.

---

## 6. Integration with Entry Points

**Sources:** `src/foundations/tokens/index.css` and `src/foundations/themes/dc.css`

`elevation.css` is imported through the standard token entry point alongside the other token files:

```css
/* src/foundations/tokens/index.css */

@import "./colors.css";
@import "./typography.css";
@import "./spacing.css";
@import "./layout.css";
@import "./radius.css";
@import "./borders.css";
@import "./elevation.css";
```

Appearance-specific `--dc-shadow-*` definitions live inside each theme stylesheet (`src/foundations/themes/dc.css`), paired with `[data-dc-theme="..."]` and `[data-dc-appearance="light" | "dark"]`.

---

## 7. Design Decisions and Future Considerations

The initial elevation and shadow system establishes a structured, appearance-aware foundation for depth and layering in DC-UI:

- **Separation of `z-index` and shadows:** Stacking tiers live in `src/foundations/tokens/elevation.css`, while appearance-aware shadow values live in theme stylesheets (`src/foundations/themes/*.css`).
- **Appearance-aware shadows (`light` and `dark`):** Light mode favors subtle warm-tinted depth; dark mode pairs stronger drop shadows with a subtle top highlight and deeper inset contrast.
- **Outer and opposing inset shadows:** Consistent outer shadow projection is paired with a recessed `--dc-shadow-inset` token rather than fragmented directional variants.
- **Consumer flexibility:** Consumers can override stacking tiers, appearance-specific shadows, or fallback tokens independently without modifying DC-UI package files.
- **Future extensibility:** Additional stacking tiers or surface elevation conventions may be introduced as complex layered components and overlays mature.

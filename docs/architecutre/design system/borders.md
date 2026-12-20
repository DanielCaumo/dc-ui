# Border System

## 1. Purpose

The DC-UI Border System defines the stroke width, border style, and structural border foundations used across the library, establishing consistent dividers, container outlines, and directional emphasis indicators for primitives, components, and layout compositions.

It is organized into two main layers:

- **Border Width Tokens:** a compact scale of stroke thicknesses (`0`, `1px`, `2px`, `4px`) that provides consistent visual weight across outlines and emphasis bars.
- **Semantic Border Tokens:** contextual border shorthands and directional stroke contracts consumed by DC-UI components, resolving stroke colors through semantic color tokens from the Color System.

Unlike color tokens, border tokens remain theme-agnostic and delegate all color adaptation (including light/dark modes and status variants such as `success`, `warning`, and `danger`) to semantic color tokens.

Consumers can override, replace, or ignore any border token without modifying package files.

### Core Principles

- Restraint and visual clarity guide border definitions across the library.
- Stroke width progression remains intentionally compact (`0`, `1px`, `2px`, `4px`) to prevent near-identical thicknesses and subpixel inconsistency.
- Components must consume border tokens and semantic color tokens rather than hardcoded `border` declarations.
- Structural border shorthands in `borders.css` represent neutral and primary accent strokes; status-specific borders (such as `success`, `warning`, or `error` alerts) compose border width and style tokens with semantic feedback color tokens at the component level.
- Directional borders use CSS logical properties (`border-block`, `border-inline`, `border-inline-start`, `border-inline-end`) where appropriate to support bidirectional layouts.
- Consumers can customize border thicknesses and shorthands without modifying package files.
- The addition of new border tokens should be driven by recurring structural requirements rather than isolated component variants.

---

## 2. Border Width Tokens

**Source:** `src/foundations/tokens/borders.css`

Border width tokens represent raw stroke thickness values organized into a four-step scale.

They provide a shared reference for component outlines, dividers, and directional indicator bars without prescribing specific colors or sides.

### 2.1 Border Width Scale

DC-UI defines four border width tokens, ranging from `0` to `4px`:

| Token                     | Value | Typical Usage                                                                            |
| ------------------------- | ----- | ---------------------------------------------------------------------------------------- |
| `--dc-border-width-none`  | `0`   | Borderless surfaces, reset states, and unbordered variants.                              |
| `--dc-border-width-thin`  | `1px` | Default outlines for inputs, cards, tables, and structural dividers.                     |
| `--dc-border-width-thick` | `2px` | Active indicators, selected tabs, and medium-emphasis outlines.                          |
| `--dc-border-width-heavy` | `4px` | High-emphasis directional accent bars (such as callouts, blockquotes, or status alerts). |

Pixel units (`px`) are used for border widths so thin strokes render crisply on screen without fractional subpixel blurring across zoom levels.

### 2.2 Border Width Rules

- Border width tokens must remain in `px` units (with `0` for `--dc-border-width-none`).
- Components should reference border width tokens rather than arbitrary pixel thicknesses.
- New width steps should only be introduced if a recurring structural or accessibility requirement cannot be met by `1px`, `2px`, or `4px`.
- Border width tokens must not introduce component-specific naming.

---

## 3. Semantic Border Tokens

**Source:** `src/foundations/tokens/borders.css`

Semantic border tokens combine border width, border style, and semantic color references into reusable CSS border shorthands consumed by DC-UI components.

By separating structural border shorthands from status-specific component variants, the border system stays compact while supporting full borders, borderless states, single-side borders, and axis-oriented borders.

### 3.1 Semantic Token Reference

DC-UI initially defines eight semantic border tokens:

| Token                       | Purpose                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `--dc-border-style`         | Base stroke style applied across standard borders (`solid`).                         |
| `--dc-border-none`          | Transparent zero-width border shorthand for borderless states without layout shift.  |
| `--dc-border-default`       | Standard `1px` neutral border for containers, inputs, and cards.                     |
| `--dc-border-strong`        | Higher-contrast `1px` neutral border for emphasized outlines or hover states.        |
| `--dc-border-side`          | Standard `1px` neutral stroke for single-side or two-side dividers.                  |
| `--dc-border-side-strong`   | Higher-contrast `1px` neutral stroke for prominent single-side or two-side dividers. |
| `--dc-border-accent-side`   | `2px` primary accent stroke for selected indicators and active tabs.                 |
| `--dc-border-emphasis-side` | `4px` primary accent stroke for strong directional highlights and callout bars.      |

### 3.2 Default Semantic Mappings

The default semantic border tokens resolve as follows:

| Token                       | Default Value                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `--dc-border-style`         | `solid`                                                                            |
| `--dc-border-none`          | `var(--dc-border-width-none) var(--dc-border-style) transparent`                   |
| `--dc-border-default`       | `var(--dc-border-width-thin) var(--dc-border-style) var(--dc-color-border)`        |
| `--dc-border-strong`        | `var(--dc-border-width-thin) var(--dc-border-style) var(--dc-color-border-strong)` |
| `--dc-border-side`          | `var(--dc-border-width-thin) var(--dc-border-style) var(--dc-color-border)`        |
| `--dc-border-side-strong`   | `var(--dc-border-width-thin) var(--dc-border-style) var(--dc-color-border-strong)` |
| `--dc-border-accent-side`   | `var(--dc-border-width-thick) var(--dc-border-style) var(--dc-color-primary)`      |
| `--dc-border-emphasis-side` | `var(--dc-border-width-heavy) var(--dc-border-style) var(--dc-color-primary)`      |

### 3.3 Directional and Two-Sided Usage Patterns

Rather than defining separate global tokens for every combination of side and color, components apply semantic border tokens to the required edges:

- **Full border:** `border: var(--dc-border-default);`
- **No border:** `border: var(--dc-border-none);`
- **Single-side border:** `border-bottom: var(--dc-border-side);`, `border-top: var(--dc-border-side);`, or `border-inline-start: var(--dc-border-side);`
- **Top and bottom borders (block axis):** `border-block: var(--dc-border-side);`
- **Left and right borders (inline axis):** `border-inline: var(--dc-border-side);`
- **Directional emphasis bar:** `border-inline-start: var(--dc-border-emphasis-side);`

### 3.4 Status and Contextual Variants (Alerts, Badges, Validation)

Contextual feedback components—such as `success`, `warning`, `error`/`danger`, and `info` alerts—should **not** rely on dedicated status shorthands in `borders.css`. Instead, they compose `--dc-border-width-*` and `--dc-border-style` with the corresponding semantic feedback color tokens from `colors.css`:

```css
.dc-alert[data-variant="success"] {
  border: var(--dc-border-width-thin) var(--dc-border-style)
    var(--dc-color-success-border);
  border-inline-start-width: var(--dc-border-width-heavy);
}
```

This keeps `borders.css` focused on structural geometry while allowing theme appearances and feedback color overrides to govern status colors automatically.

### 3.5 Semantic Token Rules

- Components must consume semantic border tokens (or compose `--dc-border-width-*` and `--dc-border-style` with semantic color tokens) rather than hardcoded `border` strings.
- `--dc-border-none` uses `transparent` with `0` width so components toggling borders on state changes can preserve predictable box model behavior.
- Adding, renaming, or removing public border tokens must be treated as an API change.

---

## 4. Customization

**Source:** `src/foundations/tokens/borders.css`

Border tokens are defined in `:root` and inherit theme-aware border colors automatically through `--dc-color-border`, `--dc-color-border-strong`, and `--dc-color-primary`.

### 4.1 Customizing Border Tokens

Consumers can override any border width, border style, or semantic border shorthand in their own stylesheet. Custom declarations must be loaded after DC-UI stylesheets to ensure cascade precedence:

```css
:root {
  /* Width overrides */
  --dc-border-width-thick: 2px;
  --dc-border-width-heavy: 3px;

  /* Semantic border overrides */
  --dc-border-default: var(--dc-border-width-thin) solid
    var(--dc-color-border-strong);
  --dc-border-emphasis-side: var(--dc-border-width-heavy) solid
    var(--dc-color-accent);
}
```

### 4.2 Customizing Border Colors

Because semantic border tokens reference `--dc-color-border`, `--dc-color-border-strong`, and `--dc-color-primary`, updating semantic color tokens in `colors.css` or within a theme selector (`[data-theme="..."]`) automatically updates all standard and directional borders across the library.

---

## 5. Border System Architecture

The border system follows this dependency direction:

```text
Semantic Color Tokens (src/foundations/tokens/colors.css)
       |
       | Supply theme-aware stroke colors
       v
Border Width & Style Tokens (src/foundations/tokens/borders.css)
       |
       | Combine into
       v
Semantic Border Tokens
       |
       | Consumed by (or composed with feedback colors in)
       v
DC-UI Components

```

Border width and style tokens establish consistent stroke weights.

Semantic color tokens supply theme-aware colors without duplicating color definitions inside `borders.css`.

Semantic border tokens define the standard structural border API, while contextual components compose border widths with semantic status colors as needed.

---

## 6. Integration with the Token Entry Point

**Source:** `src/foundations/tokens/index.css`

The border stylesheet is imported after `colors.css` so semantic border shorthands can reference `--dc-color-*` tokens cleanly:

```css
/* src/foundations/tokens/index.css */

@import "./colors.css";
@import "./typography.css";
@import "./spacing.css";
@import "./layout.css";
@import "./radius.css";
@import "./borders.css";
```

This ensures border tokens are registered through the standard DC-UI token entry point and are available to components and consumers.

---

## 7. Design Decisions and Future Considerations

The initial border system establishes a lean, composable stroke contract aligned with standard design system practices:

- **Four-step thickness scale:** `0`, `1px`, `2px`, and `4px` cover borderless states, standard outlines, active indicators, and bold directional bars without introducing redundant intermediate thicknesses.
- **Separation of geometry and status colors:** Structural borders live in `borders.css`, while contextual status colors (`success`, `warning`, `error`) remain in `colors.css` and are composed inside components like `Alert`.
- **Directional flexibility without token bloat:** Single-side and two-side tokens (`--dc-border-side`, `--dc-border-accent-side`, `--dc-border-emphasis-side`) work with CSS logical properties (`border-top`, `border-bottom`, `border-block`, `border-inline`, `border-inline-start`) so components can target any edge or axis cleanly.
- **Consumer flexibility:** Consumers can override border widths, shorthands, or underlying semantic colors independently without modifying package files.
- **Future extensibility:** Dashed/focus-specific outline tokens or component-level border variables may be added as interactive form and overlay components expand.

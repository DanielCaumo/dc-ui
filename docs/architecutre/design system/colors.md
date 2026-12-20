# Color System

## 1. Purpose

The DC-UI Color System defines the color foundations used across the library, establishing a consistent visual language for primitives, components, and interface compositions.

It is organized into two main layers:

- **Primitive Color Tokens:** raw color palettes provided as optional references for consumers.
- **Semantic Color Tokens:** contextual color variables that define the official color contract consumed by DC-UI components.

The color system also supports multiple themes and appearances, allowing consumers to customize the visual identity of their applications without changing the library's internal implementation.

### Core Principles

- Semantic tokens are the official color contract consumed by components.
- Primitive palettes are optional references, not mandatory dependencies.
- Themes define semantic color values.
- Appearance defines how a theme adapts to different display modes.
- Components must never depend directly on primitive color tokens.
- Consumers can customize or replace colors without modifying package files.

---

## 2. Primitive Color Tokens

**Source:** `src/foundations/tokens/colors.css`

Primitive tokens represent raw color values without contextual meaning.

DC-UI provides two initial reference palettes:

### 2.1 Brand Palette

The Brand palette represents the visual identity of the DC-UI project.

- **Color direction:** Muted Olive.
- **Purpose:** Brand identity and visual emphasis.
- **Usage:** Reference palette for consumers building or customizing their own design systems.

The palette provides eleven shades, from `50` to `950`, allowing different levels of emphasis and contrast.

### 2.2 Neutral Palette

The Neutral palette provides the neutral foundation of the DC-UI visual identity.

- **Color direction:** Warm Gray.
- **Purpose:** Neutral surfaces, backgrounds, borders, and text references.
- **Usage:** Reference palette for consumers building or customizing their own design systems.

The palette also provides eleven shades, from `50` to `950`.

### 2.3 Primitive Palette Rules

Primitive palettes are optional.

Consumers can:

- Use the default palettes as provided.
- Override individual values.
- Replace the palettes with their own colors.
- Ignore the palettes entirely and define semantic colors directly.

Primitive palettes do not define the official styling contract of DC-UI components.

Semantic tokens are responsible for that contract.

---

## 3. Semantic Color Tokens

**Source:** `src/foundations/themes/`

Semantic tokens represent the contextual meaning of colors within an interface.

Unlike primitive tokens, semantic tokens do not describe a particular color or shade. They describe the role a color plays in the interface.

All DC-UI components must consume semantic color tokens rather than primitive palette values.

The semantic token names are part of the public DC-UI API and must remain consistent across themes and appearances.

### 3.1 Primary

Primary colors represent the main interactive and visual emphasis of an interface.

| Token                      | Description                                                 |
| -------------------------- | ----------------------------------------------------------- |
| `--dc-color-primary`       | Main primary color used for prominent actions and emphasis. |
| `--dc-color-primary-hover` | Primary color used in hover states.                         |
| `--dc-color-on-primary`    | Foreground color for content placed over the primary color. |

### 3.2 Secondary

Secondary colors represent supporting interactive elements and actions that should have less visual emphasis than primary elements.

| Token                        | Description                                                   |
| ---------------------------- | ------------------------------------------------------------- |
| `--dc-color-secondary`       | Main secondary color.                                         |
| `--dc-color-secondary-hover` | Secondary color used in hover states.                         |
| `--dc-color-on-secondary`    | Foreground color for content placed over the secondary color. |

### 3.3 Background and Surfaces

These tokens define the structural color layers of an interface.

| Token                         | Description                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `--dc-color-background`       | Main application background.                                                                                  |
| `--dc-color-surface`          | Default background for components and interface sections.                                                     |
| `--dc-color-surface-elevated` | Background for visually elevated surfaces, such as popovers and elevated panels.                              |
| `--dc-color-surface-hover`    | Surface color used in hover states.                                                                           |
| `--dc-color-overlay`          | Translucent layer used to obscure or visually separate background content, such as behind modals and drawers. |

### 3.4 Text

These tokens define the primary text hierarchy.

| Token                   | Description                             |
| ----------------------- | --------------------------------------- |
| `--dc-color-text`       | Primary text color.                     |
| `--dc-color-text-muted` | Secondary or less prominent text color. |

### 3.5 Borders and Focus

These tokens define boundaries, separation, and keyboard focus visibility.

| Token                      | Description                                     |
| -------------------------- | ----------------------------------------------- |
| `--dc-color-border`        | Default border and divider color.               |
| `--dc-color-border-strong` | More prominent border color.                    |
| `--dc-color-focus-ring`    | Focus indicator color for interactive elements. |

### 3.6 Neutral

Neutral colors represent non-contextual neutral elements that need a distinct visual treatment.

| Token                        | Description                                          |
| ---------------------------- | ---------------------------------------------------- |
| `--dc-color-neutral`         | Neutral foreground or emphasis color.                |
| `--dc-color-neutral-surface` | Background surface associated with neutral elements. |

### 3.7 Contextual Colors

Contextual colors communicate status, feedback, and meaning independently of the primary brand identity.

Each contextual category provides a foreground color and a corresponding surface color.

#### Success

Represents successful operations, positive feedback, and completed states.

| Token                        | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| `--dc-color-success`         | Success foreground and emphasis color.           |
| `--dc-color-success-surface` | Background surface for success-related elements. |

#### Warning

Represents caution, attention, and potentially problematic situations.

| Token                        | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| `--dc-color-warning`         | Warning foreground and emphasis color.           |
| `--dc-color-warning-surface` | Background surface for warning-related elements. |

#### Danger

Represents errors, destructive actions, and critical situations.

| Token                       | Description                                     |
| --------------------------- | ----------------------------------------------- |
| `--dc-color-danger`         | Danger foreground and emphasis color.           |
| `--dc-color-danger-surface` | Background surface for danger-related elements. |

#### Info

Represents informative messages and neutral notifications.

| Token                     | Description                                    |
| ------------------------- | ---------------------------------------------- |
| `--dc-color-info`         | Informational foreground and emphasis color.   |
| `--dc-color-info-surface` | Background surface for informational elements. |

### 3.8 Semantic Token Rules

- Every theme must provide values for all required semantic color tokens.
- Every appearance supported by a theme must implement the same semantic token contract.
- Semantic tokens must not depend on a specific primitive palette.
- Components must not introduce their own undocumented global color variables.
- Adding, renaming, or removing public semantic tokens must be treated as an API change.

---

## 4. Theme and Appearance

**Source:** `src/foundations/themes/`

Themes define the semantic color values used by DC-UI components.

Appearance defines the display mode of a theme.

These concepts are independent:

- **Theme:** defines the visual identity and semantic color mapping.
- **Appearance:** defines the presentation mode, such as light or dark.

The default DC-UI theme is identified by `dc-ui`.

### 4.1 Theme Selection

Themes are selected using the `data-dc-theme` attribute.

Example:

```html
<html data-dc-theme="dc-ui"></html>
```

A consumer may create additional themes with their own complete semantic color mappings.

### 4.2 Appearance Selection

Appearance is selected independently using the `data-dc-appearance` attribute.

Supported initial appearances:

- `light`
- `dark`

Example:

```html
<html data-dc-theme="dc-ui" data-dc-appearance="light"></html>
```

### 4.3 Theme and Appearance Combination

Each theme must provide a complete semantic color mapping for every supported appearance.

Example:

```css
/* DC-UI — Light Appearance */

[data-dc-theme="dc-ui"][data-dc-appearance="light"] {
  /* Semantic color tokens */
}

/* DC-UI — Dark Appearance */

[data-dc-theme="dc-ui"][data-dc-appearance="dark"] {
  /* Semantic color tokens */
}
```

Themes must not rely on another theme's appearance definitions.

This ensures that each theme remains independent and can evolve without introducing unintended dependencies.

### 4.4 Appearance Rules

- Light and dark are appearances, not separate themes.
- Each appearance must define the complete semantic color contract.
- Consumers explicitly select both theme and appearance.
- No implicit theme or appearance fallback is assumed.
- `color-scheme` should be defined appropriately for each appearance to support native browser controls and surfaces.
- Appearance may be applied to the root document or to a specific subtree, allowing different visual modes within the same application.

---

## 5. DC-UI Default Color Direction

The default DC-UI theme establishes the visual reference for consumers adopting the library without customization.

The initial direction is based on the primitive palettes defined in `tokens/colors.css`.

### 5.1 Brand Identity

**Reference palette:** Muted Olive.

Olive is the primary brand direction for DC-UI.

It provides a distinctive but restrained visual identity, avoiding the conventional blue-centered appearance common in many UI libraries.

The primary semantic tokens should use appropriate shades of the Olive palette, with separate values for light and dark appearances.

### 5.2 Neutral Foundation

**Reference palette:** Warm Gray.

The Neutral palette provides the foundation for backgrounds, surfaces, borders, and text.

Its warm undertone complements the Olive palette and establishes a consistent visual relationship between brand and structural colors.

### 5.3 Contextual Colors

Success, Warning, Danger, and Info use independent contextual color families.

These colors should communicate their respective meanings consistently and should not be derived from the brand palette.

Their foreground and surface values must be selected to provide appropriate contrast in both light and dark appearances.

### 5.4 Default Theme Values

The following values are implementation placeholders. They establish the intended mapping without locking the final color values.

| Semantic Role    | Default Reference                                  |
| ---------------- | -------------------------------------------------- |
| Primary          | Brand / Olive                                      |
| Primary Hover    | Darker Olive in Light; Lighter Olive in Dark       |
| On Primary       | Contrast-validated foreground                      |
| Secondary        | Neutral-based supporting color                     |
| Secondary Hover  | Appearance-adjusted Neutral                        |
| On Secondary     | Contrast-validated foreground                      |
| Background       | Lightest Neutral in Light; Darkest Neutral in Dark |
| Surface          | Neutral or white-based surface                     |
| Surface Elevated | Appearance-adjusted elevated surface               |
| Surface Hover    | Subtle Neutral variation                           |
| Overlay          | Translucent dark overlay                           |
| Text             | Dark Neutral in Light; Light Neutral in Dark       |
| Text Muted       | Secondary Neutral                                  |
| Border           | Subtle Neutral                                     |
| Border Strong    | More prominent Neutral                             |
| Focus Ring       | Accessible Olive-based focus color                 |
| Neutral          | Neutral palette                                    |
| Neutral Surface  | Neutral surface variation                          |
| Success          | Contextual Green                                   |
| Warning          | Contextual Amber                                   |
| Danger           | Contextual Red                                     |
| Info             | Contextual Blue                                    |

Final values must be validated for contrast, readability, and consistency across components before the default theme is considered complete.

### 5.5 Default Theme Reference

```css
[data-dc-theme="dc-ui"][data-dc-appearance="light"] {
  /* Primary */
  --dc-color-primary: #687642;
  --dc-color-primary-hover: #535f36;
  --dc-color-on-primary: #ffffff;

  /* Secondary */
  --dc-color-secondary: #e6e4da;
  --dc-color-secondary-hover: #d5d2c5;
  --dc-color-on-secondary: #35342d;

  /* Background and Surfaces */
  --dc-color-background: #fafaf7;
  --dc-color-surface: #ffffff;
  --dc-color-surface-elevated: #ffffff;
  --dc-color-surface-hover: #f2f1eb;
  --dc-color-overlay: rgb(36 36 31 / 0.45);

  /* Text */
  --dc-color-text: #35342d;
  --dc-color-text-muted: #666354;

  /* Borders and Focus */
  --dc-color-border: #e6e4da;
  --dc-color-border-strong: #d5d2c5;
  --dc-color-focus-ring: #818f54;

  /* Neutral */
  --dc-color-neutral: #817d6f;
  --dc-color-neutral-surface: #f2f1eb;

  /* Success */
  --dc-color-success: #477653;
  --dc-color-success-surface: #edf5ed;

  /* Warning */
  --dc-color-warning: #a66b18;
  --dc-color-warning-surface: #faf2e3;

  /* Danger */
  --dc-color-danger: #b64b43;
  --dc-color-danger-surface: #faeeec;

  /* Info */
  --dc-color-info: #4d7185;
  --dc-color-info-surface: #edf3f6;
}

[data-dc-theme="dc-ui"][data-dc-appearance="dark"] {
  /* Primary */
  --dc-color-primary: #9eaa70;
  --dc-color-primary-hover: #bbc493;
  --dc-color-on-primary: #252c1e;

  /* Secondary */
  --dc-color-secondary: #4c4a40;
  --dc-color-secondary-hover: #666354;
  --dc-color-on-secondary: #fafaf7;

  /* Background and Surfaces */
  --dc-color-background: #24241f;
  --dc-color-surface: #35342d;
  --dc-color-surface-elevated: #414a3e;
  --dc-color-surface-hover: #4c4a40;
  --dc-color-overlay: rgb(0 0 0 / 0.65);

  /* Text */
  --dc-color-text: #fafaf7;
  --dc-color-text-muted: #bdb9a9;

  /* Borders and Focus */
  --dc-color-border: #4c4a40;
  --dc-color-border-strong: #666354;
  --dc-color-focus-ring: #bbc493;

  /* Neutral */
  --dc-color-neutral: #bdb9a9;
  --dc-color-neutral-surface: #414a3e;

  /* Success */
  --dc-color-success: #91c99a;
  --dc-color-success-surface: #293d2e;

  /* Warning */
  --dc-color-warning: #e8bd70;
  --dc-color-warning-surface: #443820;

  /* Danger */
  --dc-color-danger: #e99a91;
  --dc-color-danger-surface: #472b2a;

  /* Info */
  --dc-color-info: #91bdcf;
  --dc-color-info-surface: #293b43;
}
```

---

## 6. Color System Architecture

The color system follows this dependency direction:

```text
Primitive Palettes
       |
       | Optional reference
       v
Theme Definitions
       |
       | Define semantic values
       v
Semantic Color Tokens
       |
       | Consumed by
       v
DC-UI Components
```

Primitive palettes provide optional raw color references.

Themes define the actual semantic values.

Components consume semantic tokens exclusively.

This separation allows DC-UI to provide a complete default visual identity while preserving the flexibility required for consumers to create and maintain their own design systems.

# Typography System

## 1. Purpose

The DC-UI Typography System defines the typographic foundations used across the library, establishing a clear, accessible, and consistent reading experience for primitives, components, and interface compositions.

It is organized into two main layers:

- **Font Loading Assets:** self-hosted variable font faces loaded independently from token definitions.
- **Primitive Typography Tokens:** raw typographic values (font families, weights, styles, sizes, line heights, and letter spacing) that define the official typographic foundation consumed by components or referenced when building semantic typography roles.

The typography system remains decoupled from color themes and appearances, ensuring visual stability and preventing layout shift across display modes while allowing consumers to customize or replace any typographic value without modifying package files.

### Core Principles

- Accessibility and character legibility guide default typeface selection.
- Scalable units (`rem`, `em`, and unitless ratios) ensure compatibility with browser and user accessibility settings.
- Font loading is isolated from token definitions so consumers can replace fonts cleanly.
- Typography tokens remain independent of themes and appearances unless explicitly overridden.
- Components must consume typography tokens rather than hardcoded font stacks or magic pixel values.
- Consumers can use, override, replace, or ignore default typographic foundations without modifying package files.

---

## 2. Font Loading and Default Typefaces

**Source:** `src/styles/fonts/index.css`

DC-UI uses **Fontsource** to bundle and self-host its default variable fonts. Rather than relying on external CDNs (such as Google Fonts) at runtime, `.woff2` binaries are resolved and served directly alongside the application's own assets—ensuring offline reliability, predictable performance, and zero third-party network requests for end users.

### 2.1 Runtime Dependencies

Fontsource variable packages are declared as runtime dependencies:

- `@fontsource-variable/atkinson-hyperlegible-next`
- `@fontsource-variable/newsreader`
- `@fontsource-variable/atkinson-hyperlegible-mono`

### 2.2 Font Loading Configuration

Font imports are centralized in `src/styles/fonts/index.css`, loading full variable weight ranges (`200`–`800`) across both normal and true italic variants (avoiding synthetic browser slanting):

```css
@import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
@import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";

@import "@fontsource-variable/newsreader/opsz.css";
@import "@fontsource-variable/newsreader/opsz-italic.css";

@import "@fontsource-variable/atkinson-hyperlegible-mono/wght.css";
@import "@fontsource-variable/atkinson-hyperlegible-mono/wght-italic.css";
```

Font loading is included in both the standalone and Tailwind stylesheet entrypoints. Consumers do not need to install Fontsource packages or import fonts separately when using standard entrypoints. Because Fontsource splits `.woff2` assets by Unicode range, browsers only download the subsets required by rendered content.

### 2.3 Default Typeface Direction

DC-UI selects three complementary variable typefaces designed to balance low-vision legibility, technical precision, and expressive editorial contrast:

#### Primary — Atkinson Hyperlegible Next

- **Role:** General interface typography (navigation, labels, forms, controls, and body copy).
- **Direction:** High-legibility neo-grotesque sans-serif.
- **Rationale:** Engineered specifically to maximize character differentiation—clearly distinguishing easily confused glyphs (such as `I`, `l`, and `1`, or `0` and `O`)—to reduce cognitive friction and reading fatigue across dense UI layouts.

#### Accent — Newsreader

- **Role:** Expressive and editorial typography (featured headings, pull quotes, narrative sections, and visual emphasis).
- **Direction:** Optical-size serif (`opsz`).
- **Rationale:** Paired with Atkinson Hyperlegible Next, Newsreader introduces deliberate typographic contrast—bringing warmth, authority, and editorial rhythm to key moments in an interface without compromising readability. Its variable optical sizing axis adapts stroke weight and proportions naturally from compact subheadings to large display titles.

#### Monospace — Atkinson Hyperlegible Mono

- **Role:** Code snippets, technical identifiers, tabular data, and command-line output.
- **Direction:** High-legibility fixed-width typeface.
- **Rationale:** Applies the same unambiguous glyph differentiation principles of the primary family to a monospaced grid, preventing misreads in technical strings while maintaining visual harmony with `--dc-font-primary`.

---

## 3. Primitive Typography Tokens

**Source:** `src/styles/tokens/typography.css`

Primitive typography tokens represent raw typographic values without rigid contextual lock-in. They are exposed globally through `src/styles/tokens/index.css` and form the official typographic contract for DC-UI components.

### 3.1 Font Families

Font family tokens define the default variable font stacks alongside system fallback stacks to ensure text remains legible if preferred fonts are unavailable or overridden.

| Token               | Default Font                 | Fallback Stack                                   | Purpose                                              |
| ------------------- | ---------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| `--dc-font-primary` | `Atkinson Hyperlegible Next` | `system-ui, -apple-system, sans-serif`           | Primary interface typography.                        |
| `--dc-font-accent`  | `Newsreader`                 | `Georgia, Cambria, "Times New Roman", serif`     | Accent typography for expressive and editorial text. |
| `--dc-font-mono`    | `Atkinson Hyperlegible Mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` | Monospaced typography for code and technical values. |

### 3.2 Font Weights

DC-UI provides a continuous variable font weight scale ranging from `200` to `800`.

| Token                  | Value | Description             |
| ---------------------- | ----- | ----------------------- |
| `--dc-font-extralight` | `200` | Extra-light weight.     |
| `--dc-font-light`      | `300` | Light weight.           |
| `--dc-font-regular`    | `400` | Default body weight.    |
| `--dc-font-medium`     | `500` | Medium emphasis weight. |
| `--dc-font-semibold`   | `600` | Semi-bold weight.       |
| `--dc-font-bold`       | `700` | Bold emphasis weight.   |
| `--dc-font-extrabold`  | `800` | Extra-bold weight.      |

### 3.3 Font Styles

Font style tokens define upright and italic presentation states, both natively supported by all three default variable font families.

| Token              | Value    | Description            |
| ------------------ | -------- | ---------------------- |
| `--dc-font-normal` | `normal` | Standard upright text. |
| `--dc-font-italic` | `italic` | True italic text.      |

### 3.4 Font Sizes

DC-UI defines a scalable typographic size scale using `rem` units so all text scales proportionally with the user's root font size and browser accessibility settings.

| Token           | Value      | Equivalent (`16px` root) |
| --------------- | ---------- | ------------------------ |
| `--dc-text-xs`  | `0.75rem`  | `12px`                   |
| `--dc-text-sm`  | `0.875rem` | `14px`                   |
| `--dc-text-md`  | `1rem`     | `16px`                   |
| `--dc-text-lg`  | `1.125rem` | `18px`                   |
| `--dc-text-xl`  | `1.25rem`  | `20px`                   |
| `--dc-text-2xl` | `1.5rem`   | `24px`                   |
| `--dc-text-3xl` | `1.875rem` | `30px`                   |
| `--dc-text-4xl` | `2.25rem`  | `36px`                   |
| `--dc-text-5xl` | `3rem`     | `48px`                   |
| `--dc-text-6xl` | `3.75rem`  | `60px`                   |

### 3.5 Line Heights

Line height tokens control vertical rhythm between lines of text using unitless ratios that scale proportionally with active font sizes.

| Token                  | Value   | Description                                |
| ---------------------- | ------- | ------------------------------------------ |
| `--dc-leading-tight`   | `1.2`   | Compact line height for large headings.    |
| `--dc-leading-snug`    | `1.375` | Slightly tighter rhythm for subheadings.   |
| `--dc-leading-normal`  | `1.5`   | Standard reading rhythm for body copy.     |
| `--dc-leading-relaxed` | `1.625` | Airy rhythm for long-form reading.         |
| `--dc-leading-loose`   | `1.75`  | Maximum vertical separation between lines. |

### 3.6 Letter Spacing

Letter spacing tokens control horizontal tracking between characters using `em` units so spacing scales relative to the current element's font size.

| Token                  | Value      | Description                                   |
| ---------------------- | ---------- | --------------------------------------------- |
| `--dc-tracking-tight`  | `-0.025em` | Slightly tightened tracking for display text. |
| `--dc-tracking-normal` | `0`        | Default natural character spacing.            |
| `--dc-tracking-wide`   | `0.025em`  | Slightly expanded tracking for small labels.  |
| `--dc-tracking-wider`  | `0.05em`   | Wide tracking for uppercase micro-copy.       |

### 3.7 Typography Token Rules

- Components must consume typography tokens (`--dc-font-*`, `--dc-text-*`, `--dc-leading-*`, `--dc-tracking-*`) rather than hardcoded values.
- Font size tokens must remain in `rem` units; line heights must remain unitless; letter spacing must remain in `em` units.
- Components must not introduce undocumented global typography variables.
- Adding, renaming, or removing public typography tokens must be treated as an API change.

---

## 4. Theme Independence and Customization

**Source:** `src/styles/tokens/index.css`

Unlike semantic color tokens, typography tokens are defined globally in `:root` rather than scoped per `[data-dc-theme]` or `[data-dc-appearance]`.

```css
/* src/styles/tokens/index.css */
@import "./colors.css";
@import "./typography.css";
```

### 4.1 Customizing Typography Tokens

Consumers can override any default typography token in their own stylesheet. Custom declarations must be loaded after DC-UI stylesheets to ensure cascade precedence:

```css
:root {
  --dc-font-primary: "Inter", system-ui, sans-serif;
  --dc-font-accent: "Georgia", serif;
  --dc-font-mono: "JetBrains Mono", monospace;

  --dc-text-md: 1.0625rem;
  --dc-leading-normal: 1.55;
}
```

### 4.2 Replacing Default Fonts

Consumers replacing the default font families are responsible for providing their own font loading mechanism (self-hosted `@font-face` rules, third-party font providers, or system font stacks).

Because `src/styles/fonts/index.css` is decoupled from `src/styles/tokens/typography.css`, consumers have two adoption paths:

- **Standard Entrypoint Override:** Override `--dc-font-*` while importing the standard DC-UI stylesheet. Default `@font-face` declarations remain registered in CSS, though modern browsers skip downloading `.woff2` files for unreferenced font families.
- **Zero-Font-Asset Setup:** Import only the token and theme entrypoints (omitting `src/styles/fonts/index.css`) to avoid registering default `@font-face` rules entirely.

### 4.3 Theme-Specific Overrides

While typography remains constant across themes and appearances by default to avoid layout shift, consumers may scope typography overrides to specific `[data-dc-theme]` selectors when building distinct multi-brand design systems.

---

## 5. Typography System Architecture

The typography system follows this dependency direction:

```text
Fontsource Variable Packages
       |
       | Loaded via src/styles/fonts/index.css
       v
@font-face Declarations
       |
       | Referenced by
       v
Primitive Typography Tokens (src/styles/tokens/typography.css)
       |
       | Consumed by (or overridden by consumers)
       v
DC-UI Components

```

Font loading registers self-hosted variable font faces independently.

Primitive typography tokens define the public typographic API in `:root`.

Components consume typography tokens exclusively, allowing DC-UI to deliver an accessible, legible default voice while remaining fully customizable for downstream design systems.

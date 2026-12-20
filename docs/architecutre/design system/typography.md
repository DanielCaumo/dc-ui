# Typography Foundations

## 1. Purpose

The DC-UI Typography Foundations define the default typographic system used across the library, establishing a consistent, accessible, and reusable reading experience for primitives, components, and interface compositions.

The system combines two complementary layers:

- **Primitive Typography Tokens:** raw typographic values such as font families, weights, styles, sizes, line heights, and letter spacing.
- **Reusable Typography Styles:** predefined typographic roles that combine primitive tokens into consistent styles for common interface content.

Both layers are maintained together in a single foundation stylesheet.

The typography system remains independent of color themes and appearances by default. Consumers can customize or replace typographic values and styles without modifying package files.

### Core Principles

- Accessibility and character legibility guide default typeface selection.
- Scalable units (`rem`, `em`, and unitless ratios) ensure compatibility with browser and user accessibility settings.
- Font loading is isolated from typography definitions so consumers can replace fonts cleanly.
- Primitive tokens provide reusable values without imposing mandatory visual roles.
- Reusable styles establish consistent typographic conventions across the library.
- Typography styles are based on visual roles rather than HTML elements.
- Components should consume typography tokens and reusable styles rather than introducing arbitrary values.
- Consumers can use, override, replace, or ignore default typographic foundations.

---

## 2. Font Loading and Default Typefaces

**Source:** `src/foundations/fonts/index.css`

DC-UI uses Fontsource to bundle and self-host its default variable fonts. Rather than relying on external CDNs at runtime, `.woff2` assets are resolved and served alongside the application's assets.

This provides predictable font delivery without requiring end users to make third-party font requests.

### 2.1 Runtime Dependencies

Fontsource variable packages are declared as runtime dependencies:

- `@fontsource-variable/atkinson-hyperlegible-next`
- `@fontsource-variable/newsreader`
- `@fontsource-variable/atkinson-hyperlegible-mono`

### 2.2 Font Loading Configuration

Font imports are centralized in `src/foundations/fonts/index.css`:

```css
@import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
@import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";

@import "@fontsource-variable/newsreader/opsz.css";
@import "@fontsource-variable/newsreader/opsz-italic.css";

@import "@fontsource-variable/atkinson-hyperlegible-mono/wght.css";
@import "@fontsource-variable/atkinson-hyperlegible-mono/wght-italic.css";
```

The configuration provides variable weight ranges and native italic variants, avoiding synthetic browser slanting.

Font loading is included in the standard standalone and Tailwind stylesheet entrypoints. Consumers do not need to install Fontsource packages or import fonts separately when using these entrypoints.

Fontsource may split font assets into multiple Unicode subsets. Browsers can request the subsets needed by rendered content.

### 2.3 Default Typeface Direction

DC-UI provides three complementary variable typefaces.

#### Primary — Atkinson Hyperlegible Next

- **Role:** General interface typography, including navigation, labels, forms, controls, and body copy.
- **Direction:** High-legibility sans-serif.
- **Rationale:** Designed to improve character differentiation, helping distinguish easily confused glyphs such as `I`, `l`, and `1`, or `0` and `O`.

#### Accent — Newsreader

- **Role:** Expressive and editorial typography, such as featured headings, pull quotes, narrative sections, and visual emphasis.
- **Direction:** Optical-size serif.
- **Rationale:** Introduces typographic contrast, warmth, and editorial character without replacing the primary interface typeface.

#### Monospace — Atkinson Hyperlegible Mono

- **Role:** Code snippets, technical identifiers, tabular data, and command-line output.
- **Direction:** High-legibility monospaced typeface.
- **Rationale:** Applies the same character differentiation principles to technical content while maintaining visual harmony with the primary typeface.

The accent and monospace families are optional typographic resources. They should only be used where their respective roles provide value.

---

## 3. Primitive Typography Tokens

**Source:** `src/foundations/foundations/typography.css`

Primitive typography tokens represent raw typographic values without rigid contextual meaning.

They provide the building blocks for reusable typography styles and can also be referenced directly by consumers when building their own design systems.

### 3.1 Font Families

| Token               | Default Font               | Purpose                             |
| ------------------- | -------------------------- | ----------------------------------- |
| `--dc-font-primary` | Atkinson Hyperlegible Next | Primary interface typography        |
| `--dc-font-accent`  | Newsreader                 | Editorial and expressive typography |
| `--dc-font-mono`    | Atkinson Hyperlegible Mono | Code and technical content          |

Each token includes a system fallback stack to ensure readable text when the preferred font is unavailable.

### 3.2 Font Weights

DC-UI provides a variable font weight scale ranging from `200` to `800`.

| Token                  | Value | Description |
| ---------------------- | ----: | ----------- |
| `--dc-font-extralight` |   200 | Extra-light |
| `--dc-font-light`      |   300 | Light       |
| `--dc-font-regular`    |   400 | Regular     |
| `--dc-font-medium`     |   500 | Medium      |
| `--dc-font-semibold`   |   600 | Semi-bold   |
| `--dc-font-bold`       |   700 | Bold        |
| `--dc-font-extrabold`  |   800 | Extra-bold  |

### 3.3 Font Styles

| Token              | Value    | Description  |
| ------------------ | -------- | ------------ |
| `--dc-font-normal` | `normal` | Upright text |
| `--dc-font-italic` | `italic` | Italic text  |

### 3.4 Font Sizes

DC-UI defines a scalable typographic size scale using `rem` units.

| Token           |      Value | Equivalent (16px root) |
| --------------- | ---------: | ---------------------: |
| `--dc-text-xs`  |  `0.75rem` |                   12px |
| `--dc-text-sm`  | `0.875rem` |                   14px |
| `--dc-text-md`  |     `1rem` |                   16px |
| `--dc-text-lg`  | `1.125rem` |                   18px |
| `--dc-text-xl`  |  `1.25rem` |                   20px |
| `--dc-text-2xl` |   `1.5rem` |                   24px |
| `--dc-text-3xl` | `1.875rem` |                   30px |
| `--dc-text-4xl` |  `2.25rem` |                   36px |
| `--dc-text-5xl` |     `3rem` |                   48px |
| `--dc-text-6xl` |  `3.75rem` |                   60px |

### 3.5 Line Heights

Line height tokens use unitless ratios so they scale proportionally with the active font size.

| Token                  | Value | Description                       |
| ---------------------- | ----: | --------------------------------- |
| `--dc-leading-tight`   |   1.2 | Compact rhythm for large headings |
| `--dc-leading-snug`    | 1.375 | Tighter rhythm for headings       |
| `--dc-leading-normal`  |   1.5 | Standard reading rhythm           |
| `--dc-leading-relaxed` | 1.625 | More spacious reading rhythm      |
| `--dc-leading-loose`   |  1.75 | Expanded vertical separation      |

### 3.6 Letter Spacing

Letter spacing tokens use `em` units so spacing scales relative to the current font size.

| Token                  |      Value | Description                           |
| ---------------------- | ---------: | ------------------------------------- |
| `--dc-tracking-tight`  | `-0.025em` | Tightened tracking                    |
| `--dc-tracking-normal` |        `0` | Natural character spacing             |
| `--dc-tracking-wide`   |  `0.025em` | Expanded tracking                     |
| `--dc-tracking-wider`  |   `0.05em` | Wide tracking for uppercase microcopy |

---

## 4. Reusable Typography Styles

DC-UI provides reusable typographic styles that combine primitive tokens into predefined visual roles.

These styles establish consistency across components and compositions while allowing consumers to customize their appearance.

### 4.1 Display

| Class              | Mobile | Desktop | Weight | Intended Use                                           |
| ------------------ | -----: | ------: | -----: | ------------------------------------------------------ |
| `.dc-text-display` |   36px |    48px |    700 | Large featured titles and prominent page introductions |

Display styles are intended for prominent content and should be used selectively.

### 4.2 Headings

| Class                | Mobile | Desktop | Weight | Intended Use                           |
| -------------------- | -----: | ------: | -----: | -------------------------------------- |
| `.dc-text-heading-1` |   30px |    36px |    700 | Primary page headings                  |
| `.dc-text-heading-2` |   24px |    30px |    600 | Major section headings                 |
| `.dc-text-heading-3` |   20px |    20px |    600 | Subsection headings                    |
| `.dc-text-heading-4` |   18px |    18px |    600 | Smaller section and component headings |

### 4.3 Body Text

| Class              | Size | Weight | Intended Use                             |
| ------------------ | ---: | -----: | ---------------------------------------- |
| `.dc-text-body-lg` | 18px |    400 | Introductory and emphasized body content |
| `.dc-text-body`    | 16px |    400 | Standard interface and paragraph content |
| `.dc-text-body-sm` | 14px |    400 | Secondary and compact body content       |

### 4.4 Supporting Text

| Class                 | Size | Weight | Intended Use                                                 |
| --------------------- | ---: | -----: | ------------------------------------------------------------ |
| `.dc-text-caption`    | 12px |    400 | Captions, timestamps, and metadata                           |
| `.dc-text-label`      | 14px |    500 | Form labels and interface labels                             |
| `.dc-text-overline`   | 12px |    600 | Short uppercase contextual labels                            |
| `.dc-text-supporting` | 14px |    400 | Helper text, validation messages, and supporting information |

Supporting text styles define typography only. Their colors should come from semantic color tokens.

For example, error feedback can use `.dc-text-supporting` together with `--dc-color-danger`.

### 4.5 Font Family Utilities

DC-UI also exposes utility classes for explicitly selecting a font family:

| Class              | Token               | Purpose                |
| ------------------ | ------------------- | ---------------------- |
| `.dc-font-primary` | `--dc-font-primary` | Primary interface font |
| `.dc-font-accent`  | `--dc-font-accent`  | Editorial font         |
| `.dc-font-mono`    | `--dc-font-mono`    | Monospaced font        |

These utilities allow consumers to apply a font family independently of a predefined text role.

---

## 5. Typography Usage Conventions

### 5.1 Visual Roles, Not HTML Elements

Typography styles are based on visual roles rather than HTML element selectors.

DC-UI does not impose global typographic styles on elements such as `h1`, `h2`, `p`, or `span`.

Consumers and components should select the appropriate semantic HTML element and apply the desired visual style independently.

Example:

```tsx
<h1 className="dc-text-display">
  Dashboard
</h1>

<section>
  <h2 className="dc-text-heading-2">
    Recent activity
  </h2>

  <p className="dc-text-body">
    Your latest account activity is displayed below.
  </p>

  <span className="dc-text-caption">
    Last updated today
  </span>
</section>
```

This separation ensures that visual presentation does not replace or interfere with HTML semantics and accessibility.

### 5.2 Heading Hierarchy

Heading classes establish visual hierarchy but do not determine document structure.

Consumers should maintain a logical heading hierarchy using semantic HTML elements, independently of the visual class applied.

For example, a section heading may use `.dc-text-heading-2` while retaining the appropriate semantic heading element.

### 5.3 Form Feedback and Supporting Content

Helper text, error messages, and success messages can share the same supporting typographic style.

Their semantic meaning should be communicated through color, accessibility attributes, and appropriate markup rather than through separate typographic classes.

Example:

```tsx
<p className="dc-text-supporting" id="email-error">
  Please enter a valid email address.
</p>
```

When associated with a form control, use appropriate accessibility attributes such as `aria-describedby` and `aria-invalid`.

---

## 6. Responsive Typography

DC-UI uses a minimal responsive typography strategy.

Only the largest typographic roles receive different mobile and desktop sizes by default:

- Display
- Heading 1
- Heading 2

The initial desktop breakpoint is `768px`.

Other typography styles maintain consistent sizes across viewport widths.

This approach provides sufficient hierarchy without introducing unnecessary responsive token variations or excessive size changes.

Consumers can override these conventions in their own stylesheets when their applications require different responsive behavior.

---

## 7. Customization

**Source:** `src/foundations/foundations/typography.css`

All typography tokens and reusable styles are customizable through CSS.

Consumers should override values in their own stylesheets rather than modifying files inside the installed package.

### 7.1 Customizing Primitive Tokens

Consumers can replace any default typography token.

Example:

```css
:root {
  --dc-font-primary: "Inter", system-ui, sans-serif;
  --dc-font-accent: "Georgia", serif;
  --dc-font-mono: "JetBrains Mono", monospace;

  --dc-text-md: 1.0625rem;
  --dc-leading-normal: 1.55;
}
```

Changing a primitive token automatically affects reusable styles that reference it.

### 7.2 Customizing Reusable Styles

Consumers can also override individual typography classes when they need to change a specific visual role without changing the underlying primitive scale.

Example:

```css
.dc-text-heading-1 {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.15;
}
```

This allows organizations to adapt the default typographic hierarchy to their own Design Systems.

### 7.3 Theme-Specific Typography

Typography remains independent of themes and appearances by default.

However, consumers may scope typography overrides to a specific theme when building multi-brand applications.

Example:

```css
[data-dc-theme="brand-a"] {
  --dc-font-primary: "Inter", sans-serif;
}

[data-dc-theme="brand-b"] {
  --dc-font-primary: "Roboto", sans-serif;
}
```

Appearance-specific typography overrides are also possible, but should be used only when necessary.

---

## 8. Replacing Default Fonts

Consumers replacing the default font families are responsible for providing their own font loading mechanism, such as self-hosted `@font-face` rules, third-party font providers, or system font stacks.

Because font loading is isolated from typography foundations, consumers have two adoption paths:

- **Standard Entrypoint Override:** Import the standard DC-UI stylesheet and override `--dc-font-*` tokens. Default font-face declarations remain registered, but browsers generally avoid downloading font assets that are not used.
- **Custom Font Setup:** Import the necessary foundation and theme styles without the default font-loading entrypoint, and register the consumer's own fonts.

This separation allows consumers to retain DC-UI's typography conventions while using their own typefaces.

---

## 9. Typography Foundation Architecture

The typography system is maintained in a single category stylesheet:

```text
src/foundations/
├── foundations/
│   ├── index.css
│   └── typography.css
├── fonts/
│   └── index.css
└── themes/
    └── index.css
```

`foundations/typography.css` contains:

1. Primitive typography tokens.
2. Font family utility classes.
3. Display and heading styles.
4. Body text styles.
5. Supporting text styles.
6. Responsive typography rules.

`fonts/index.css` contains only the font loading configuration and associated font-face declarations.

The foundations entrypoint imports the typography stylesheet:

```css
/* src/foundations/foundations/index.css */

@import "./typography.css";
```

Standard package stylesheet entrypoints should import the foundations entrypoint and the font-loading entrypoint as appropriate.

### 9.1 Dependency Direction

The typography system follows this dependency direction:

```text
Fontsource Variable Packages
          |
          v
fonts/index.css
          |
          v
Font-face Declarations

Primitive Typography Tokens
          |
          v
Reusable Typography Styles
          |
          v
DC-UI Components and Compositions
```

Font loading registers the available font families independently.

Primitive tokens provide the raw values used by reusable styles.

Reusable styles establish consistent typographic roles.

Components and compositions consume these foundations rather than redefining their own global typography conventions.

---

## 10. Typography Token and Style Rules

- Components should use the available typography tokens and reusable styles instead of introducing arbitrary hardcoded values.
- Primitive tokens must remain independent of specific components.
- Reusable styles must be based on primitive tokens wherever appropriate.
- Font sizes must use scalable units such as `rem`.
- Line heights should use unitless ratios.
- Letter spacing should use relative units such as `em`.
- Typography styles must not impose global HTML element defaults.
- Color and semantic feedback states must remain independent from typography styles.
- New typography roles should be introduced only when they represent a recurring and meaningful visual need.
- Adding, renaming, or removing public typography tokens or reusable classes must be treated as a public API change.

## 11. Expected Outcome

The DC-UI Typography Foundations provide a complete starting point for consistent interface typography.

Consumers receive:

- Self-hosted default variable fonts.
- A reusable primitive typography scale.
- Ready-to-use typographic roles.
- Responsive heading conventions.
- Independent font and style customization.
- A foundation that can be adopted directly or adapted for a custom Design System.

The system aims to provide useful defaults without restricting consumer flexibility or introducing unnecessary typographic complexity.

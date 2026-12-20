# Layout System

## 1. Purpose

The DC-UI Layout System defines the structural dimensions, sizing conventions, and reusable layout utilities used across the library.

It establishes consistent patterns for page containers, content regions, text measure, navigation structures, sidebars, grids, and overlays.

The layout system brings together:

- Primitive layout values.
- Semantic layout tokens.
- Responsive layout conventions.
- Reusable CSS layout utilities.

These foundations are independent of individual component implementations and can be consumed by DC-UI components, compositions, and consumer applications.

Consumers can override, replace, or ignore the public CSS custom properties and utilities without modifying package files.

### Core Principles

- Structural clarity and overflow prevention guide layout decisions.
- Layout utilities should remain independent of individual components.
- Semantic layout tokens represent structural roles rather than rigid measurements.
- Existing semantic spacing tokens should be reused whenever appropriate.
- Responsive behavior should be centralized and consistent.
- Layout foundations should work independently of Tailwind CSS.
- Utilities should cover recurring layout patterns without attempting to replace CSS Grid or Flexbox.
- New layout tokens and utilities should be introduced based on recurring requirements rather than isolated use cases.

---

## 2. Layout Values and Tokens

**Source:** `src/foundations/layout.css`

The Layout stylesheet consolidates layout values, semantic dimensions, responsive behavior, and reusable utilities into a single foundation file.

### 2.1 Primitive Layout Values

Primitive layout values provide default references used by layout utilities.

| Token                  | Default Value | Purpose                                                          |
| ---------------------- | ------------: | ---------------------------------------------------------------- |
| `--dc-layout-grid-min` |       `16rem` | Minimum preferred width of automatically generated grid columns. |

These values are implementation references and can be overridden by consumers.

### 2.2 Semantic Layout Tokens

Semantic layout tokens represent structural dimensions consumed by layout foundations and components.

DC-UI initially defines the following tokens:

| Token                          | Purpose                                                |
| ------------------------------ | ------------------------------------------------------ |
| `--dc-layout-container-max`    | Maximum width of the main page container.              |
| `--dc-layout-content-max`      | Maximum width of primary content areas.                |
| `--dc-layout-prose-max`        | Maximum readable width for long-form text.             |
| `--dc-layout-header-height`    | Standard height for a top header bar.                  |
| `--dc-layout-sidebar-width`    | Standard width for a sidebar region.                   |
| `--dc-layout-navigation-width` | Standard width for a lateral navigation rail or panel. |
| `--dc-layout-modal-max`        | Maximum width for modal dialogs.                       |
| `--dc-layout-drawer-width`     | Standard width for slide-over drawers.                 |

Additional semantic layout tokens may be introduced as recurring structural requirements emerge.

### 2.3 Container, Content, and Prose

These three tokens represent different levels of width constraint:

| Token                       | Intended Usage                                                               |
| --------------------------- | ---------------------------------------------------------------------------- |
| `--dc-layout-container-max` | Main page boundaries and outer layout containers.                            |
| `--dc-layout-content-max`   | Primary content areas within a page.                                         |
| `--dc-layout-prose-max`     | Text-heavy content such as articles, documentation, and reading experiences. |

The distinction allows applications to maintain consistent page boundaries while providing narrower content regions and comfortable text measure.

---

## 3. Responsive Behavior

Layout tokens adapt their values according to viewport width while preserving stable semantic names.

The initial implementation uses two responsive ranges:

| Range             |        Breakpoint | Behavior                                                                          |
| ----------------- | ----------------: | --------------------------------------------------------------------------------- |
| Mobile            |     Below `48rem` | Full-width content, mobile-safe structural dimensions, and single-column layouts. |
| Tablet and larger | `48rem` and above | Constrained content widths, sidebar dimensions, and wider overlay proportions.    |

The `48rem` breakpoint is an initial DC-UI layout convention, not a universal device classification.

### 3.1 Mobile Defaults

Mobile values are declared in `:root` and provide safe defaults for narrow viewports.

| Token                          | Mobile Value                      | Purpose                                                                 |
| ------------------------------ | --------------------------------- | ----------------------------------------------------------------------- |
| `--dc-layout-container-max`    | `100%`                            | Allows the main container to use available width.                       |
| `--dc-layout-content-max`      | `100%`                            | Prevents primary content from exceeding the viewport.                   |
| `--dc-layout-prose-max`        | `65ch`                            | Defines a readable text measure.                                        |
| `--dc-layout-header-height`    | `var(--dc-space-16)`              | Establishes the default header height.                                  |
| `--dc-layout-sidebar-width`    | `100%`                            | Allows sidebar content to occupy the available width when stacked.      |
| `--dc-layout-navigation-width` | `100%`                            | Allows navigation to adapt to narrow layouts.                           |
| `--dc-layout-modal-max`        | `calc(100vw - var(--dc-space-8))` | Keeps modal dialogs within the viewport with horizontal breathing room. |
| `--dc-layout-drawer-width`     | `100%`                            | Allows drawers to occupy the full viewport width.                       |

### 3.2 Tablet and Larger Overrides

Starting at `48rem`, layout tokens define wider structural dimensions:

| Token                          |                Value |
| ------------------------------ | -------------------: |
| `--dc-layout-container-max`    |              `80rem` |
| `--dc-layout-content-max`      |              `72rem` |
| `--dc-layout-prose-max`        |               `65ch` |
| `--dc-layout-header-height`    | `var(--dc-space-16)` |
| `--dc-layout-sidebar-width`    |              `18rem` |
| `--dc-layout-navigation-width` |              `16rem` |
| `--dc-layout-modal-max`        |              `36rem` |
| `--dc-layout-drawer-width`     |              `28rem` |

### 3.3 Breakpoint Conventions

DC-UI maintains named breakpoint reference tokens in its breakpoint definitions:

| Token          |   Value |
| -------------- | ------: |
| `--dc-tablet`  | `48rem` |
| `--dc-laptop`  | `64rem` |
| `--dc-desktop` | `80rem` |
| `--dc-wide`    | `96rem` |

These names provide a consistent vocabulary for responsive design across the project.

However, CSS custom properties cannot currently be referenced directly inside standard media query conditions.

Therefore, media queries use their corresponding literal values:

```css
@media (min-width: 48rem) {
  /* Tablet and larger */
}

@media (min-width: 64rem) {
  /* Laptop and larger */
}
```

The literal values must remain synchronized with their corresponding named breakpoint tokens.

CSS Custom Media may be evaluated in the future if build tooling and browser compatibility make named media query conditions a suitable implementation.

---

## 4. Layout Utilities

**Source:** `src/foundations/layout.css`

DC-UI provides reusable layout utilities for common application structures.

These utilities consume semantic layout and spacing tokens and remain independent of individual component implementations.

### 4.1 Container

**Class:** `.dc-container`

Centers page content, constrains its maximum width, and provides horizontal spacing.

```css
.dc-container {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--dc-layout-container-max);
  margin-inline: auto;
  padding-inline: var(--dc-spacing-container);
}
```

Common uses:

- Main page wrappers.
- Application content boundaries.
- Section containers.
- Responsive page layouts.

### 4.2 Content

**Class:** `.dc-content`

Constrains the width of primary content areas.

```css
.dc-content {
  width: 100%;
  max-width: var(--dc-layout-content-max);
  margin-inline: auto;
}
```

Common uses:

- Main content sections.
- Forms.
- Dashboard content.
- Content areas within larger page containers.

### 4.3 Prose

**Class:** `.dc-prose`

Controls the maximum readable width of text-heavy content.

```css
.dc-prose {
  width: 100%;
  max-width: var(--dc-layout-prose-max);
}
```

Common uses:

- Articles.
- Documentation.
- Long-form descriptions.
- Reading experiences.

### 4.4 Stack

**Class:** `.dc-stack`

Arranges elements vertically using consistent spacing.

```css
.dc-stack {
  display: flex;
  flex-direction: column;
  gap: var(--dc-layout-gap, var(--dc-spacing-stack));
}
```

Common uses:

- Forms.
- Lists.
- Card content.
- Vertical groups of sections.

Optional local customization:

```css
--dc-layout-gap
```

### 4.5 Cluster

**Class:** `.dc-cluster`

Arranges elements horizontally, allowing them to wrap when space is insufficient.

```css
.dc-cluster {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--dc-layout-gap, var(--dc-spacing-stack));
}
```

Common uses:

- Action groups.
- Buttons.
- Tags.
- Filters.
- Inline navigation elements.

Optional local customization:

```css
--dc-layout-gap
```

### 4.6 Grid

**Class:** `.dc-grid`

Creates a responsive grid that automatically adapts the number of columns according to the available space.

```css
.dc-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--dc-layout-grid-min)), 1fr)
  );
  gap: var(--dc-layout-gap, var(--dc-spacing-grid));
}

.dc-grid > * {
  min-width: 0;
}
```

Common uses:

- Card collections.
- Product listings.
- Dashboards.
- Galleries.
- Responsive content panels.

Optional local customization:

```css
--dc-layout-gap
--dc-layout-grid-min
```

Example:

```css
.product-grid {
  --dc-layout-grid-min: 14rem;
  --dc-layout-gap: var(--dc-space-6);
}
```

### 4.7 Sidebar Layout

**Class:** `.dc-sidebar-layout`

Creates a primary content area alongside a sidebar.

On smaller viewports, the layout uses a single column. At `48rem` and above, it places the main content and sidebar side by side.

```css
.dc-sidebar-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--dc-layout-gap, var(--dc-spacing-container));
}

@media (min-width: 48rem) {
  .dc-sidebar-layout {
    grid-template-columns:
      minmax(0, 1fr)
      var(--dc-layout-sidebar-width);
  }
}

.dc-sidebar-layout > * {
  min-width: 0;
}
```

Common uses:

- Application dashboards.
- Settings pages.
- Documentation layouts.
- Content pages with supplementary navigation or information.

Optional local customization:

```css
--dc-layout-sidebar-width
--dc-layout-gap
```

The HTML structure determines the order of the main content and sidebar. The utility does not hide or reorder essential content.

### 4.8 Center

**Class:** `.dc-center`

Centers content horizontally and vertically.

```css
.dc-center {
  display: grid;
  place-items: center;
  margin-inline: auto;
}
```

Common uses:

- Empty states.
- Loading states.
- Centered messages.
- Simple centered content regions.

### 4.9 Full Width

**Class:** `.dc-full-width`

Allows an element to occupy the available width.

```css
.dc-full-width {
  width: 100%;
}
```

Common uses:

- Full-width controls.
- Content regions.
- Responsive elements.

### 4.10 Min Width

**Class:** `.dc-min-width-0`

Prevents intrinsic content sizing from forcing a flexible layout beyond its available width.

```css
.dc-min-width-0 {
  min-width: 0;
}
```

Common uses:

- Grid children.
- Flex children.
- Text containers.
- Layouts containing long or unbreakable content.

### 4.11 Overflow

DC-UI provides two basic overflow utilities.

**Classes:** `.dc-overflow-auto` and `.dc-overflow-hidden`

```css
.dc-overflow-auto {
  overflow: auto;
}

.dc-overflow-hidden {
  overflow: hidden;
}
```

Common uses:

- Scrollable tables and data regions.
- Code blocks.
- Content clipping.
- Regions that require explicit overflow control.

These utilities should be applied intentionally because overflow behavior can affect focus visibility, scroll interactions, and positioned elements.

---

## 5. Spacing Integration

**Source:** `src/foundations/spacing.css`

Layout utilities consume the existing semantic spacing tokens rather than defining a separate spacing scale.

| Token                    | Typical Layout Usage                                     |
| ------------------------ | -------------------------------------------------------- |
| `--dc-spacing-container` | Horizontal container padding and structural layout gaps. |
| `--dc-spacing-grid`      | Grid gaps.                                               |
| `--dc-spacing-stack`     | Vertical stack and cluster gaps.                         |

Primitive spacing tokens (`--dc-space-*`) remain available for cases where a specific value is needed or where a structural dimension directly matches the primitive scale.

This keeps spacing decisions centralized and allows consumers to customize the system without modifying individual utilities.

---

## 6. Customization

Consumers can override public layout tokens and local utility properties in their own stylesheets.

Custom declarations should be loaded after DC-UI stylesheets to ensure the intended cascade precedence.

### 6.1 Customizing Semantic Layout Tokens

```css
:root {
  --dc-layout-prose-max: 70ch;
  --dc-layout-header-height: 4.5rem;
  --dc-layout-modal-max: calc(100vw - var(--dc-space-6));
}

@media (min-width: 48rem) {
  :root {
    --dc-layout-container-max: 84rem;
    --dc-layout-content-max: 76rem;
    --dc-layout-sidebar-width: 20rem;
    --dc-layout-navigation-width: 17rem;
    --dc-layout-modal-max: 40rem;
    --dc-layout-drawer-width: 30rem;
  }
}
```

### 6.2 Customizing Individual Utilities

Utilities that expose local custom properties can be adjusted without changing global layout tokens.

```css
.dashboard-grid {
  --dc-layout-grid-min: 18rem;
  --dc-layout-gap: var(--dc-space-6);
}

.form-stack {
  --dc-layout-gap: var(--dc-space-4);
}
```

Local custom properties provide flexibility for individual structures while preserving the global layout contract.

### 6.3 Customizing Responsive Behavior

Consumers can override responsive dimensions using their own media queries while preserving the semantic token names.

The initial DC-UI implementation uses viewport-based media queries. Container queries may be evaluated in the future for nested or embedded layouts whose dimensions depend on their parent container rather than the viewport.

Container-based responsiveness is not part of the initial layout foundation contract.

---

## 7. Layout System Architecture

The layout system follows this dependency direction:

```text
Primitive Spacing Tokens
          |
          | Referenced where values align
          v
Semantic Spacing Tokens
          |
          | Consumed by
          v
Layout Values and Semantic Dimensions
          |
          | Responsive adaptation
          v
Reusable Layout Utilities
          |
          | Consumed by
          v
DC-UI Components, Compositions and Consumer Applications
```

The architecture establishes the following responsibilities:

- Primitive spacing tokens provide raw spatial values.
- Semantic spacing tokens define reusable spacing intentions.
- Layout values define structural dimensions and width constraints.
- Responsive rules adapt structural values across viewports.
- Layout utilities provide reusable structural patterns.
- Components and compositions consume these foundations without owning or redefining the global layout system.

---

## 8. Integration

**Source:** `src/foundations/index.css`

The Layout foundation is imported through the main DC-UI styles entry point alongside the other foundations.

Example:

```css
@import "./tokens/index.css";
@import "./fonts/index.css";
@import "./themes/index.css";

@import "./typography.css";
@import "./layout.css";
```

The exact import structure may vary according to the package entry points, but the required dependency order must be preserved:

1. Primitive and semantic spacing tokens.
2. Layout values and utilities.
3. Components and compositions.

This ensures referenced custom properties are available when the layout utilities are consumed.

The Layout foundation does not depend on color themes, appearances, or individual component styles.

It also does not require Tailwind CSS or its preflight styles to function.

---

## 9. Design Decisions and Future Considerations

The initial Layout foundation is intentionally compact and focused on recurring application requirements.

Key decisions:

- **Single foundation stylesheet:** Layout values, semantic dimensions, responsive rules, and utilities are consolidated in `src/foundations/layout.css`.
- **Mobile-first behavior:** Narrow viewport values are the defaults, with structural adaptations applied at wider viewports.
- **Shared breakpoint vocabulary:** Named breakpoint tokens provide project-wide references, while current media queries use literal values due to CSS custom property limitations.
- **Semantic spacing integration:** Layout utilities consume existing semantic spacing tokens rather than introducing another spacing scale.
- **Reusable structural patterns:** Container, content, prose, stack, cluster, grid, sidebar layout, and centering cover common application layouts.
- **Overflow prevention:** Flexible children and content regions use explicit sizing conventions where necessary.
- **No component-specific dependencies:** Components and compositions can consume the foundations without requiring changes to the global layout system.
- **Tailwind independence:** The foundation works as standalone CSS.
- **Consumer flexibility:** Public custom properties and local utility properties allow customization without modifying package files.
- **Controlled extensibility:** Additional utilities, structural tokens, and container-query patterns should be introduced only when recurring requirements justify them.

The initial system is not intended to replace CSS Grid, Flexbox, or application-specific layout implementations. It provides a consistent foundation for the most common structural patterns while leaving room for consumers to build more specialized layouts.

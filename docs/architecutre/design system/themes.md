# Theme and Appearance System

## 1. Purpose

The DC-UI Theme and Appearance System defines how the library manages visual identity and light or dark presentation through CSS Custom Properties.

The system separates two independent concepts:

- **Theme:** Defines the visual identity of an application, including semantic colors, shadows, and other theme-dependent visual properties.
- **Appearance:** Defines how a theme is presented in light or dark mode.

Both concepts work together while remaining independently selectable.

DC-UI provides a default theme, identified as `dc`, with light and dark appearances. Consumers can customize the default theme or create their own themes without modifying package files.

### Core Principles

- Theme identity and appearance mode must remain independent concepts.
- Each theme defines its own supported appearances.
- Semantic CSS Custom Properties provide the public interface for theme values.
- Themes must remain independent of individual component implementations.
- Theme selection must be consistent across components and compositions.
- Consumers can override existing theme values or define entirely new themes.
- Theme and appearance changes must be possible at runtime.
- Theme configuration should be applied through standard HTML data attributes.
- Components rendered through portals must receive the appropriate theme configuration.
- Theme definitions must not introduce dependencies on specific frameworks or components.

---

## 2. Theme and Appearance Architecture

The system uses two HTML data attributes to identify the active visual configuration.

| Attribute            | Responsibility                   | Example           |
| -------------------- | -------------------------------- | ----------------- |
| `data-dc-theme`      | Identifies the active theme      | `dc`              |
| `data-dc-appearance` | Identifies the active appearance | `light` or `dark` |

Both attributes are applied independently to the same root element.

### 2.1 Theme Identity

Theme identity determines which visual definition is active.

The default theme is identified by:

```html
data-dc-theme="dc"
```

Consumers can introduce additional themes using their own identifiers.

For example:

```html
data-dc-theme="brand-a" data-dc-theme="brand-b"
```

Each theme must provide its own CSS Custom Property definitions.

### 2.2 Appearance Mode

Appearance determines whether the active theme uses its light or dark presentation.

DC-UI supports two appearance identifiers:

- `light`
- `dark`

Appearance is not a separate theme. It is a visual mode defined within each theme.

For example, the default theme provides both:

```html
data-dc-theme="dc" data-dc-appearance="light"
```

```html
data-dc-theme="dc" data-dc-appearance="dark"
```

A consumer-created theme can also define both appearances using the same convention.

### 2.3 Combined Configuration

Theme and appearance are applied together:

```html
<html data-dc-theme="dc" data-dc-appearance="light">
  <!-- Application -->
</html>
```

This approach allows applications to change either dimension independently without requiring a different theme identifier for each combination.

---

## 3. Default Theme

**Source:** `src/foundations/themes/dc.css`

DC-UI provides `dc` as its default theme.

The default theme establishes the initial semantic visual language of the library, including:

- Primary and secondary colors.
- Background and surface colors.
- Text colors.
- Borders and focus indicators.
- Neutral and feedback colors.
- Shadows and elevation.

The theme is defined through CSS Custom Properties scoped to its theme and appearance attributes.

### 3.1 Light Appearance

The light appearance establishes the default visual presentation for the `dc` theme.

```css
[data-dc-theme="dc"][data-dc-appearance="light"] {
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

  /* Shadows */
  --dc-shadow-none: none;
  --dc-shadow-sm: 0 1px 2px 0 rgb(36 36 31 / 0.06);
  --dc-shadow-md:
    0 4px 10px -2px rgb(36 36 31 / 0.08), 0 2px 4px -2px rgb(36 36 31 / 0.05);
  --dc-shadow-lg:
    0 12px 24px -6px rgb(36 36 31 / 0.12), 0 4px 8px -4px rgb(36 36 31 / 0.06);

  /* Inset Shadow */
  --dc-shadow-inset: inset 0 2px 4px 0 rgb(36 36 31 / 0.08);
}
```

### 3.2 Dark Appearance

The dark appearance provides an alternative presentation of the same theme identity.

It maintains the semantic meaning of each token while adapting its values for dark surfaces and improved visual separation.

```css
[data-dc-theme="dc"][data-dc-appearance="dark"] {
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

  /* Shadows */
  --dc-shadow-none: none;
  --dc-shadow-sm:
    0 1px 2px 0 rgb(0 0 0 / 0.35), inset 0 1px 0 0 rgb(250 250 247 / 0.04);
  --dc-shadow-md:
    0 6px 14px -2px rgb(0 0 0 / 0.45), inset 0 1px 0 0 rgb(250 250 247 / 0.05);
  --dc-shadow-lg:
    0 16px 32px -6px rgb(0 0 0 / 0.6), inset 0 1px 0 0 rgb(250 250 247 / 0.06);

  /* Inset Shadow */
  --dc-shadow-inset: inset 0 2px 5px 0 rgb(0 0 0 / 0.45);
}
```

Both appearances share the same semantic token names. Only their values change.

This ensures that components can consume the same tokens regardless of the active appearance.

---

## 4. Theme Organization

Themes are maintained independently in the themes directory.

```text
src/foundations/
└── themes/
    ├── index.css
    └── dc.css
```

### 4.1 Theme Definition

Each theme has its own stylesheet containing its appearance definitions.

For example:

```text
themes/
├── index.css
└── dc.css
```

The `dc.css` file contains both light and dark definitions for the default theme.

This keeps the visual identity and its appearance variations together.

### 4.2 Theme Entry Point

The themes entry point centralizes theme imports.

```css
/* src/foundations/themes/index.css */

@import "./dc.css";
```

When additional themes are introduced, their stylesheets can be registered through this entry point.

For example:

```css
@import "./dc.css";
@import "./brand-a.css";
@import "./brand-b.css";
```

This organization allows the package to maintain multiple theme definitions without coupling them to individual components.

---

## 5. Applying Themes and Appearances

Theme and appearance configuration is applied through HTML data attributes.

### 5.1 Application-Level Configuration

The recommended approach is to apply both attributes to the application root.

```html
<html data-dc-theme="dc" data-dc-appearance="light">
  <body>
    <div id="root">
      <!-- Application content -->
    </div>
  </body>
</html>
```

CSS Custom Properties defined on the root element are inherited by its descendants.

As a result, DC-UI components can consume the active theme values without requiring individual theme properties.

### 5.2 Scoped Configuration

Theme configuration can also be applied to a specific container.

```html
<div data-dc-theme="dc" data-dc-appearance="dark">
  <!-- Dark interface section -->
</div>
```

This allows applications to use different theme configurations within separate interface regions when needed.

The closest matching theme configuration in the CSS inheritance tree determines the values available to a component.

### 5.3 Runtime Changes

Theme and appearance changes are supported by updating the corresponding data attributes.

For example, an application can switch from light to dark appearance without changing its theme identity:

```js
const root = document.documentElement;

root.setAttribute("data-dc-appearance", "dark");
```

Likewise, the active theme can be changed independently:

```js
const root = document.documentElement;

root.setAttribute("data-dc-theme", "brand-a");
```

Both attributes can also be updated together.

```js
const root = document.documentElement;

root.setAttribute("data-dc-theme", "brand-a");
root.setAttribute("data-dc-appearance", "light");
```

Because the theme values are defined through CSS Custom Properties, the browser recalculates the applicable styles when the attributes change.

No component-specific theme update is required.

### 5.4 Framework Integration

DC-UI does not require a specific framework or state management solution to manage theme selection.

React applications, for example, can control the attributes through their application state and render them on the root element.

The same principle applies to other frameworks and plain HTML applications.

The theme system is based on standard CSS and HTML capabilities rather than framework-specific APIs.

---

## 6. Portal Compatibility

CSS Custom Properties are inherited through the DOM tree.

Components rendered inside the themed application root receive the active theme automatically.

However, portal-based components may be rendered outside that tree.

For example, a portal attached directly to `document.body` may not inherit theme values defined only on an application container.

Applications should ensure that portal content receives the same theme and appearance configuration.

Two approaches are possible:

- **Root-Level Configuration:** Apply theme and appearance attributes to the document root, allowing portal content under `body` to inherit the same values.
- **Themed Portal Container:** Render portals inside a container that has the appropriate theme and appearance attributes.

Example:

```html
<body>
  <div id="root" data-dc-theme="dc" data-dc-appearance="light">
    <!-- Application -->
  </div>

  <div id="portal-root" data-dc-theme="dc" data-dc-appearance="light">
    <!-- Portal content -->
  </div>
</body>
```

When theme or appearance changes at runtime, applications must keep the portal configuration synchronized with the active application configuration.

---

## 7. Creating Custom Themes

Consumers can create their own themes without modifying DC-UI package files.

A custom theme follows the same data attribute conventions and semantic token names as the default theme.

### 7.1 Defining a Custom Theme

For example, a consumer can create a `brand-a.css` file:

```css
[data-dc-theme="brand-a"][data-dc-appearance="light"] {
  --dc-color-primary: #315c8c;
  --dc-color-primary-hover: #24466d;
  --dc-color-on-primary: #ffffff;

  --dc-color-secondary: #e5edf5;
  --dc-color-secondary-hover: #d1dfed;
  --dc-color-on-secondary: #26384a;

  --dc-color-background: #f7f9fc;
  --dc-color-surface: #ffffff;
  --dc-color-surface-elevated: #ffffff;
  --dc-color-surface-hover: #edf2f8;
  --dc-color-overlay: rgb(20 35 55 / 0.45);

  --dc-color-text: #26384a;
  --dc-color-text-muted: #637386;

  --dc-color-border: #dce4ed;
  --dc-color-border-strong: #c4d0df;
  --dc-color-focus-ring: #5c88b8;

  /* Define remaining semantic tokens */
}

[data-dc-theme="brand-a"][data-dc-appearance="dark"] {
  --dc-color-primary: #8db7e8;
  --dc-color-primary-hover: #b1d0f1;
  --dc-color-on-primary: #172b40;

  --dc-color-secondary: #34475d;
  --dc-color-secondary-hover: #435a73;
  --dc-color-on-secondary: #f7f9fc;

  --dc-color-background: #1c2735;
  --dc-color-surface: #26384a;
  --dc-color-surface-elevated: #30465c;
  --dc-color-surface-hover: #34475d;
  --dc-color-overlay: rgb(0 0 0 / 0.65);

  --dc-color-text: #f7f9fc;
  --dc-color-text-muted: #b7c4d3;

  --dc-color-border: #34475d;
  --dc-color-border-strong: #435a73;
  --dc-color-focus-ring: #b1d0f1;

  /* Define remaining semantic tokens */
}
```

The values above are illustrative. A production theme should provide a complete and appropriately validated set of semantic values.

### 7.2 Registering the Custom Theme

Consumers can import their custom theme stylesheet after the DC-UI stylesheet.

For example:

```css
@import "dc-ui/styles.css";
@import "./themes/brand-a.css";
```

The custom theme is then available through its identifier:

```html
<div data-dc-theme="brand-a" data-dc-appearance="light">
  <!-- Application -->
</div>
```

Custom theme styles should be maintained in the consumer project rather than inside the installed package.

### 7.3 Customizing the Default Theme

Consumers can also override the existing `dc` theme.

For example:

```css
[data-dc-theme="dc"][data-dc-appearance="light"] {
  --dc-color-primary: #315c8c;
  --dc-color-primary-hover: #24466d;
  --dc-color-focus-ring: #5c88b8;
}
```

This changes the selected theme values without requiring a new theme identifier.

This approach is useful when consumers want to retain the default theme structure while adapting its visual identity.

---

## 8. Theme and Component Integration

Themes define semantic values, while components consume those values.

Components should not define their own independent theme identities or duplicate theme-specific color definitions.

For example, a component can consume the primary color through a semantic token:

```css
.dc-button {
  background-color: var(--dc-color-primary);
  color: var(--dc-color-on-primary);
}

.dc-button:hover {
  background-color: var(--dc-color-primary-hover);
}
```

The component does not need to know whether the active configuration is `dc`, `brand-a`, light, or dark.

It only needs to reference the appropriate semantic tokens.

This separation allows the same component implementation to work across different themes and appearances.

---

## 9. Theme System Architecture

The theme system follows a centralized organization:

```text
src/foundations/
└── themes/
    ├── index.css
    └── dc.css
```

### 9.1 Responsibilities

**`themes/index.css`**

- Centralizes theme stylesheet imports.
- Provides a single entry point for theme definitions.

**`themes/dc.css`**

- Defines the default `dc` theme.
- Provides light and dark appearance values.
- Maps semantic CSS Custom Properties to their corresponding visual values.

Consumer themes are maintained separately in consumer projects.

### 9.2 Dependency Direction

The theme system follows this dependency direction:

```text
Semantic Design Tokens
          |
          v
Theme Definitions
          |
          v
Appearance Definitions
          |
          v
CSS Custom Properties
          |
          v
DC-UI Components and Compositions
```

Semantic tokens establish the visual properties that components consume.

Theme definitions provide the values for those tokens.

Appearance definitions adapt those values to light or dark presentation.

Components and compositions consume the resulting CSS Custom Properties without depending on specific theme definitions.

---

## 10. Theme and Appearance Rules

- Theme identity and appearance mode must remain independent.
- `data-dc-theme` identifies the active theme.
- `data-dc-appearance` identifies the active appearance.
- Each theme must define its own appearance values.
- Theme definitions must use consistent semantic token names.
- Themes must remain independent of individual component implementations.
- Components should consume semantic CSS Custom Properties rather than hardcoding theme-specific values.
- Consumers must be able to customize themes without modifying package files.
- Custom themes should follow the same data attribute conventions as the default theme.
- Theme and appearance changes must not require component-specific updates.
- Portal content must receive the appropriate theme configuration.
- New theme identifiers and public semantic token changes should be treated as part of the library's public API.
- New default theme presets should only be introduced when their visual definitions are established and documented.

---

## 11. Expected Outcome

The DC-UI Theme and Appearance System provides a flexible foundation for managing visual identity and presentation across applications.

Consumers receive:

- A default theme with light and dark appearances.
- Independent theme and appearance selection.
- A consistent CSS Custom Properties interface.
- Runtime theme and appearance changes.
- Support for custom themes and theme overrides.
- A consistent approach to theme inheritance and portal configuration.
- A theme architecture independent of individual components and compositions.

The system provides a functional default while allowing consumers to establish their own visual identities without modifying the DC-UI package.

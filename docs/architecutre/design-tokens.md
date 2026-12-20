# Design Tokens Architecture

## 1. Purpose and Principles

DC-UI uses a design token architecture to establish a consistent visual foundation across its primitives, components, and compositions.

The architecture must support:

- Consistent visual properties across the library.
- Customization through CSS Custom Properties.
- Multiple themes and appearances.
- Consumer-level overrides without modifying package files.
- Integration with Tailwind CSS v4.
- Independent evolution of tokens and components.
- A clear separation between token definitions and style distribution.

The design token architecture follows these principles:

1. **Consistency:** shared visual properties should be defined centrally.
2. **Customization:** consumers must be able to customize the library through its public CSS interface.
3. **Separation of concerns:** raw values, semantic decisions, and component-specific values must have distinct responsibilities.
4. **Reusability:** components should consume shared tokens whenever possible.
5. **Extensibility:** new token categories and themes should not require architectural changes.
6. **Modularity:** token layers should be organized independently to support future distribution flexibility.

## 2. Token Architecture

DC-UI uses three conceptual token layers:

1. Primitive Tokens
2. Semantic Tokens
3. Component Tokens

Each layer has a distinct responsibility and dependency direction.

```text
Primitive Tokens
       |
       v
Semantic Tokens
       |
       v
Component Tokens (optional)
       |
       v
DC-UI Components
```

Components should consume semantic tokens by default. Component tokens are introduced only when a component requires specific customization beyond the shared semantic values.

The dependency direction must remain consistent:

- Primitive tokens must not depend on semantic or component tokens.
- Semantic tokens may reference primitive tokens.
- Component tokens may reference semantic tokens.
- Components should consume semantic tokens by default and component tokens when available and justified.

This separation allows the underlying visual values to evolve without requiring changes to component implementations.

## 3. Token Layers

### 3.1 Primitive Tokens

Primitive tokens represent raw design values without assigning contextual meaning.

Examples:

```css
--dc-color-blue-600: #2563eb;
--dc-color-gray-500: #64748b;

--dc-spacing-4: 1rem;

--dc-radius-md: 0.375rem;
```

Responsibilities:

- Define foundational scales and raw values.
- Provide reusable values for higher-level tokens.
- Avoid contextual or component-specific meanings.
- Remain independent of semantic and component tokens.

Primitive tokens must not depend on other token layers.

The specific scales, values, and categories will be defined during the implementation of the design foundations.

### 3.2 Semantic Tokens

Semantic tokens represent the meaning and intended use of design values.

Examples:

```css
--dc-color-primary: var(--dc-color-blue-600);
--dc-color-secondary: var(--dc-color-gray-500);

--dc-color-background: #ffffff;
--dc-color-surface: #f8fafc;

--dc-color-text: #0f172a;
--dc-color-border: #e2e8f0;
```

Responsibilities:

- Express design intent rather than raw values.
- Provide consistent visual meaning across components.
- Reference primitive tokens whenever appropriate.
- Allow themes to change visual values without changing component implementations.
- Provide the primary customization interface consumed by DC-UI components.

Semantic tokens are the primary interface consumed by DC-UI components.

### 3.3 Component Tokens

Component tokens represent component-specific customization points.

Examples:

```css
--dc-button-background: var(--dc-color-primary);
--dc-button-radius: var(--dc-radius-md);
```

Responsibilities:

- Support component-specific customization when necessary.
- Reference semantic tokens by default.
- Avoid duplicating semantic tokens without a clear use case.
- Provide additional customization without introducing unnecessary coupling.

Component tokens are optional. Not every component requires its own token definitions.

A component should consume semantic tokens directly unless a specific customization requirement justifies introducing component tokens.

## 4. Naming Conventions

All public DC-UI CSS Custom Properties must use the `--dc-` prefix.

Token names follow this structure:

```text
--dc-{category}-{name}
```

Examples:

```css
--dc-color-primary
--dc-spacing-md
--dc-radius-lg
--dc-font-size-sm
--dc-shadow-md
```

Naming conventions:

- Use the `dc` prefix to identify ownership by DC-UI.
- Use kebab-case.
- Use descriptive and consistent category names.
- Prefer semantic names for tokens consumed by components.
- Use scale-based names for primitive values.
- Avoid generic names that may conflict with consumer styles.

The `dc` prefix must come before the token category in the public DC-UI namespace.

The same ownership principle applies to other public styling conventions:

- CSS classes must use the `.dc-` prefix, such as `.dc-button`.
- HTML data attributes must use the `data-dc-` prefix, such as `data-dc-theme`.

React public components should use conventional names without a `DC` prefix, such as `Button`, `Dialog`, and `Timeline`. The package name and CSS namespace already establish library ownership.

## 5. CSS Custom Properties as Public API

CSS Custom Properties are the primary public customization interface of DC-UI.

Consumers should be able to customize the library without modifying its distributed source files or files inside `node_modules`.

Default token definitions are distributed through the DC-UI package.

Consumers can override these values through their own CSS files:

```css
:root {
  --dc-color-primary: #7c3aed;
  --dc-color-secondary: #475569;
}
```

Consumer overrides must be applied after the corresponding DC-UI token definitions so that the consumer's declarations take precedence.

The public token naming convention is part of the library API and should be maintained consistently across releases.

Changes to public token names should be treated as API changes and handled with appropriate consideration for compatibility.

## 6. Themes and Appearance

DC-UI supports a theme architecture based on CSS Custom Properties.

Themes should override semantic token values rather than introducing entirely different token names.

Theme selection uses a prefixed HTML data attribute:

```html
<div data-dc-theme="dark"></div>
```

### 6.1 Theme Categories

The architecture supports the following theme categories:

- **Light Theme:** the default light appearance.
- **Dark Theme:** an alternative appearance with adjusted semantic token values.
- **Additional Custom Themes:** additional themes, including themes defined by consumers.

These categories establish the intended flexibility of the architecture without prescribing the implementation details of each theme.

### 6.2 Theme Principles

- The default appearance uses the default semantic token definitions.
- Additional themes override existing semantic tokens.
- Theme definitions should preserve the same public token names.
- Components must not depend on a specific theme implementation.
- Consumers may define their own themes using the public token interface.
- Theme-specific values should remain consistent with the token dependency rules.

Example:

```css
[data-dc-theme="dark"] {
  --dc-color-background: #0f172a;
  --dc-color-text: #f8fafc;
}
```

Theme implementation, runtime switching, and appearance management are defined separately from the token architecture.

## 7. Consumer Customization and Overrides

DC-UI must allow consumers to customize its visual identity without modifying the package itself.

The recommended approach is to maintain consumer-specific overrides in local CSS files.

Example:

```css
/* consumer-tokens.css */

:root {
  --dc-color-primary: #7c3aed;
  --dc-color-background: #fafafa;
}
```

The consumer imports the DC-UI styles first and its own overrides afterward.

This approach ensures:

- Package updates do not overwrite consumer customizations.
- Customizations remain under the consumer's control.
- The library maintains consistent default behavior.
- Consumers do not need to fork or modify DC-UI.
- The public customization interface remains independent of the package's internal file organization.

Consumers should customize tokens through their own CSS files rather than editing distributed files inside `node_modules`.

## 8. Tailwind CSS v4 Integration

DC-UI provides an integration with Tailwind CSS v4 through the `@theme inline` directive.

Public DC-UI tokens retain the `--dc-` prefix.

Tailwind theme variables follow Tailwind's naming conventions while preserving the DC-UI namespace.

Example:

```css
@theme inline {
  --color-dc-primary: var(--dc-color-primary);
  --color-dc-secondary: var(--dc-color-secondary);

  --color-dc-background: var(--dc-color-background);
  --color-dc-surface: var(--dc-color-surface);

  --color-dc-text: var(--dc-color-text);
  --color-dc-border: var(--dc-color-border);
}
```

This enables utilities such as:

```html
<div class="bg-dc-primary text-dc-background"></div>
```

Integration principles:

- Tailwind variables reference DC-UI tokens.
- Token values must not be duplicated unnecessarily.
- Tailwind mappings must preserve the DC-UI namespace.
- Tailwind integration must not change the public token naming convention.
- Consumers should be able to customize the underlying CSS Custom Properties independently of Tailwind.
- Tailwind-specific mappings must remain separate from the public token definitions.

The Tailwind integration is an additional styling interface, not a replacement for the underlying DC-UI token system.

## 9. File Organization

Design token definitions and style integrations are organized under `src/foundations`.

The token architecture separates each conceptual layer into its own CSS file.

Target structure:

```text
src/
└── foundations/
    ├── tokens/
    │   ├── primitives.css
    │   ├── semantic.css
    │   ├── components.css
    │   └── index.css
    ├── themes/
    ├── entries/
    │   ├── tokens.ts
    │   └── themes.ts
    ├── standalone.css
    └── tailwind.css
```

### 9.1 Token Files

| File                    | Responsibility                                 |
| ----------------------- | ---------------------------------------------- |
| `tokens/primitives.css` | Primitive token definitions                    |
| `tokens/semantic.css`   | Semantic token definitions                     |
| `tokens/components.css` | Optional component-specific token definitions  |
| `tokens/index.css`      | Central entry point importing the token layers |

The central token entry point must import the layers in dependency order:

1. Primitive tokens.
2. Semantic tokens.
3. Component tokens.

This ensures that references between layers are organized consistently.

The separation also establishes the foundation for future selective distribution of token layers, subject to the package's export configuration and dependency requirements.

### 9.2 Style Entries

| File                | Responsibility                 |
| ------------------- | ------------------------------ |
| `entries/tokens.ts` | Token stylesheet entry point   |
| `entries/themes.ts` | Theme stylesheet entry point   |
| `standalone.css`    | Standalone styles distribution |
| `tailwind.css`      | Tailwind CSS v4 integration    |

The standalone entry provides styles without requiring consumers to use Tailwind.

The Tailwind entry provides the corresponding integration with Tailwind CSS v4.

Both distribution approaches must use the same underlying token definitions to maintain visual consistency.

### 9.3 Component Styles

Component styles remain colocated with their respective components.

For example:

```text
src/
└── primitives/
    └── button/
        ├── button.tsx
        ├── button.css
        └── index.ts
```

Component styles should consume semantic tokens by default and component tokens when specific customization requirements justify them.

The organization of token files and component styles should preserve the separation between shared design foundations and component implementation.

## 10. Evolution Guidelines

The design token architecture should evolve incrementally.

When introducing new tokens:

1. Determine whether the value is primitive, semantic, or component-specific.
2. Reuse existing tokens whenever possible.
3. Follow the established naming conventions.
4. Respect the dependency direction between token layers.
5. Avoid unnecessary duplication.
6. Consider how the token behaves across different themes.
7. Preserve the public customization interface.
8. Consider the impact on existing consumers when changing public tokens.

Component-specific tokens should only be introduced when they provide meaningful customization capabilities.

New token categories should follow the same ownership and naming conventions.

New themes should reuse the existing semantic token interface rather than introducing theme-specific token names.

The architecture should remain flexible enough to support additional foundations, components, and compositions without requiring changes to its core principles.

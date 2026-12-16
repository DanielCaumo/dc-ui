# Modular Consumption Architecture

**Status:** Accepted  
**Scope:** Package Distribution, Styling Architecture, Foundations, Components and Compositions

## 1. Context

DC-UI is designed to serve two primary purposes:

- Provide ready-to-use UI components and compositions.
- Provide the foundations and infrastructure needed to create and maintain a custom Design System.

Consumers should not be required to adopt the entire toolkit. They should be able to select only the foundations, components, or compositions relevant to their projects.

The package architecture must therefore support modular consumption while preserving a centralized implementation and maintenance model.

## 2. Architectural Decision

DC-UI will follow a modular consumption architecture organized around three layers:

1. **Foundations** — shared design and styling infrastructure.
2. **Components** — independently consumable UI components.
3. **Compositions** — reusable interface structures built from components and behaviors.

These layers will be distributed through a single npm package, `dc-ui`, using independent public entrypoints.

Consumers should be able to adopt the toolkit progressively without installing separate packages or duplicating its implementation.

## 3. Foundations

Foundations provide the shared visual infrastructure used by components and compositions.

They include:

- Primitive design tokens.
- Semantic design tokens.
- Default theme and appearance definitions.
- Typography foundations.
- Spacing and layout foundations.
- Other reusable styling conventions.

Foundations can be consumed independently, allowing organizations to use DC-UI as a starting point for their own Design Systems without adopting its components.

Foundations should be imported once at the application level.

Example:

```css
@import "dc-ui/styles.css";
```

The public entrypoint should expose the necessary foundational styles without requiring consumers to import individual internal files.

## 4. Component-Level Consumption

Each component should have an independent public entrypoint and stylesheet.

For example:

```text
dc-ui/
├── button
├── input
├── card
├── dialog
├── select
└── tabs
```

A consumer should be able to import only the components they need.

Example:

```tsx
import { Button } from "dc-ui/button";
import { Input } from "dc-ui/input";
```

Their corresponding styles should also be independently consumable:

```css
@import "dc-ui/styles.css";
@import "dc-ui/button.css";
@import "dc-ui/input.css";
```

The component stylesheets should:

- Depend on shared Foundations rather than duplicate foundational definitions.
- Consume semantic design tokens whenever possible.
- Contain only the styles required by their respective components.
- Avoid introducing unnecessary global styles.
- Remain independent from unrelated component styles.

Importing Foundations should not automatically load every component stylesheet.

## 5. Composition-Level Consumption

Compositions are reusable interface structures that combine components, behaviors, and their own styling.

A composition may depend on multiple components.

For example:

```text
compositions/
└── login-form/
    ├── login-form.tsx
    ├── login-form.css
    └── index.ts
```

A `LoginForm` composition might depend on:

- Input
- Button
- Form-related behaviors
- Login form-specific styles

Consumers should be able to import a composition through a single public entrypoint:

```tsx
import { LoginForm } from "dc-ui/login-form";
```

The composition's dependencies must be made available automatically or through a clearly defined dependency and stylesheet import mechanism.

Consumers should not need to manually discover and import every internal dependency of a composition.

Composition styles must not duplicate styles already provided by their underlying components.

## 6. Styling and Distribution Strategy

DC-UI will use independent CSS entrypoints rather than relying on a single stylesheet containing every component.

The intended consumption model is:

| Consumption          | Included styles                                        |
| -------------------- | ------------------------------------------------------ |
| Foundations          | Shared design and styling infrastructure               |
| Individual component | Its own component styles                               |
| Multiple components  | Only the selected component styles                     |
| Composition          | Composition styles and required component styles       |
| Complete toolkit     | All required foundations, components, and compositions |

The package may contain all component files after installation. This does not mean every stylesheet must be loaded into the consumer's application.

The objective is to control what enters the application's CSS bundle through explicit and predictable imports.

CSS tree-shaking should not be treated as the primary mechanism for removing unused component styles. Independent stylesheets and explicit entrypoints provide a more reliable approach.

The package's bundler configuration and `package.json` must preserve CSS imports as side effects where necessary, preventing required styles from being incorrectly eliminated.

## 7. Token Customization and Documentation

DC-UI's CSS Custom Properties are part of its public customization API.

Consumers should customize the toolkit by overriding existing tokens in their own projects rather than modifying package files or copying internal stylesheets.

Example:

```css
[data-dc-theme="dc"] {
  --dc-color-primary: #2457a6;
  --dc-font-primary: "Inter", sans-serif;
  --dc-radius-md: 0.75rem;
}
```

DC-UI documentation must provide a centralized reference describing available tokens.

The documentation should include:

- Token name.
- Token category.
- Description and intended purpose.
- Default value.
- Where and how the token is used.
- Examples of customization.
- Whether the token changes between themes or appearances.

This documentation should allow consumers to identify a token, copy its name, and override its value without needing to inspect the package source code.

Component-specific tokens, when introduced, must also be documented as part of the public customization API.

## 8. Consumer Adoption Paths

The architecture must support three complementary adoption paths.

### 8.1. Foundations Only

Consumers import the foundational infrastructure and use it to build their own components and Design System.

They can benefit from:

- Token architecture.
- Default design foundations.
- Theme and appearance infrastructure.
- Reusable typography and layout conventions.

### 8.2. Selected Components

Consumers import Foundations and only the components required by their applications.

This provides ready-to-use UI components without loading unrelated component styles.

### 8.3. Compositions and Hybrid Adoption

Consumers import complete compositions or combine selected DC-UI components with their own custom components and compositions.

This allows progressive adoption and avoids requiring the toolkit to be used as an all-or-nothing solution.

## 9. Implementation Principles

The following principles should guide implementation:

1. **Single package:** Keep one centralized `dc-ui` npm package rather than creating separate packages for individual components.
2. **Independent entrypoints:** Expose foundations, components, and compositions through clear public entrypoints.
3. **Independent component styles:** Each component should have its own stylesheet.
4. **Shared foundations:** Components and compositions should consume the same foundational tokens and conventions.
5. **Explicit dependencies:** Compositions must declare and resolve their component dependencies.
6. **No unnecessary duplication:** Foundational styles should not be duplicated in individual components.
7. **Public customization API:** CSS Custom Properties must remain documented and customizable.
8. **Progressive adoption:** Consumers should be able to start with Foundations and adopt components and compositions gradually.
9. **Centralized maintenance:** The package remains the canonical implementation, allowing consumers to receive improvements through package updates.

## 10. Out of Scope

This decision does not require:

- Separate npm packages for every component.
- Automatic detection of unused CSS selectors.
- A CLI to manage component installation.
- Copying component source code into consumer projects.
- A separate implementation for Foundations-only consumers.
- A requirement to adopt all DC-UI components.

These capabilities may be considered independently in the future if they provide clear value.

## 11. Expected Outcome

This architecture allows DC-UI to function both as a modular UI toolkit and as infrastructure for building custom Design Systems.

Consumers retain control over which parts of the toolkit they adopt, while DC-UI maintains a centralized implementation, consistent foundations, and a predictable customization API.

**The guiding principle is simple: consumers should only load and adopt the parts of DC-UI they actually need, without sacrificing consistency or maintainability.**

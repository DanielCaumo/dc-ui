# DC-UI --- Design Code

> A customizable React UI toolkit built around reusable components,
> behaviors, and interface compositions.

## 1. Project Overview

**Project:** DC-UI (Design Code)\
**Package:** `dc-ui`\
**Type:** React UI Toolkit\
**Primary Language:** TypeScript\
**License:** MIT\
**Package Registry:** npm\
**Repository:** GitHub

### 1.1 Vision

DC-UI is a React UI toolkit for building consistent applications through
reusable, visually complete components, reusable interaction behaviors,
and higher-level interface compositions.

Its purpose is not simply to provide building blocks. DC-UI aims to
deliver interface solutions that are ready to use, coherent with a
shared design system, and maintained as a central product. Consuming
applications should be able to adopt these solutions without recreating
their visual implementation or maintaining application-specific wrappers
solely to apply a brand identity.

The toolkit is designed around recurring problems found in real
applications. Generic solutions can be extracted, refined, and
incorporated into DC-UI so they can evolve centrally and be reused
across projects.

### 1.2 Purpose

DC-UI reduces duplicated interface implementation and maintenance across
React applications.

It provides:

- A consistent design system with usable visual defaults.
- Components with complete, coherent styling rather than unstyled
  primitives that every application must brand independently.
- Reusable behaviors that can support different interface solutions.
- Compositions that solve more complete interface requirements,
  including complex interactions and state.
- Customization mechanisms that let consumers adapt the toolkit to
  their visual identity and application needs.

The consuming application retains ownership of its business rules, data,
content, and application-specific workflows. DC-UI owns the generic
interface functionality and its default presentation.

Visual customization should primarily happen through design tokens,
themes, and supported styling APIs. Consumers should not need to fork or
wrap every component simply to apply their brand.

### 1.3 Core Principles

- **Generic by Default:** Solutions should not depend on specific
  business domains or application requirements.
- **Visually Complete by Default:** Components and compositions should
  provide coherent, usable presentation consistent with the DC-UI
  design system.
- **Composable:** Smaller components and behaviors should be
  combinable into more complex solutions.
- **Customizable:** Consumers should be able to adapt visual identity,
  themes, content, and supported presentation details.
- **Extensible:** Consumers should be able to provide custom content,
  elements, callbacks, and additional functionality through explicit
  public APIs.
- **Reusable:** Solutions should be designed to work across different
  applications and contexts.
- **Centrally Maintained:** The official npm package should remain the
  canonical implementation, allowing improvements and new capabilities
  to be delivered through package updates.
- **Backward Compatible Where Possible:** New optional capabilities
  should preserve existing behavior by default.
- **Maintainable:** Internal implementation details should remain
  encapsulated, allowing solutions to evolve without unnecessarily
  breaking consumer applications.

## 2. Core Capabilities

DC-UI is organized around five complementary areas.

### 2.1 Foundations

The foundational layer provides the design system and visual
infrastructure used throughout the toolkit.

Responsibilities:

- Design tokens: -- Primitive tokens define available design values,
  such as color palettes, spacing scales, sizing scales, and border
  radius scales. -- Semantic tokens map primitive values to design
  intentions, such as control, container, and overlay. -- Component
  tokens define component-specific defaults, preferably referencing
  semantic tokens.
- Typography.
- Spacing and sizing scales.
- Border radius.
- Shadows and elevation.
- Icon foundations.
- Theme presets.
- Light and dark appearances.
- CSS Variables and customization mechanisms.

Foundations provide the visual identity and shared rules that make
components and compositions consistent. They should offer useful
defaults while allowing consuming applications to adapt the system to
their own brand without modifying the underlying component
implementations.

Design Principle Global design tokens establish visual consistency by
default, while component-level customization allows controlled
deviations when needed.

### 2.2 Primitives

Primitives are the smaller visual building blocks used throughout the
toolkit.

Examples:

- Button.
- Separator.
- Spinner.
- Skeleton.

Primitives should provide a complete default presentation consistent
with the DC-UI design system. They are not intended to be a collection
of unstyled elements that every consumer must style from scratch.

### 2.3 Components

Components are reusable interface elements that provide standardized
presentation and interaction. They may be built from primitives and may
rely on internal headless libraries for accessibility and interaction
logic.

Examples:

- Input.
- Checkbox.
- Select.
- Badge.
- Avatar.
- Card.
- Dialog.
- Popover.
- Tooltip.
- Accordion.
- Tabs.

Components should have consistent public APIs, accessible interaction
patterns, and complete visual defaults. Their appearance should be
adaptable primarily through tokens, themes, variants, and supported
styling APIs. They must remain independent of application-specific
business logic.

Component Customization

- Components may expose documented visual props for common
  customization needs, such as size, variant, and radius.
- Component props may override default semantic token values for
  individual instances without changing the global design tokens.
- Consumers may use className, style, and supported CSS custom
  properties for more specific customization.
- Local customization must not require modifying global design tokens
  or the component implementation. Design Principle Global design
  tokens establish visual consistency by default, while
  component-level customization allows controlled deviations when
  needed.

### 2.4 Behaviors

Behaviors provide reusable interaction logic and functionality that can
be applied to different interface implementations.

They are not necessarily visual components. A behavior may expose hooks,
utilities, state management, or headless interaction mechanisms.

Examples:

- Drag and Drop.
- Sortable Lists.
- Multi-selection.
- Resizable Panels.
- Keyboard Navigation.
- Virtualization.
- Infinite Scroll.
- Undo and Redo.

Behaviors should be reusable independently or combined with components
and compositions. Whenever possible, their logic should remain
independent of visual presentation.

### 2.5 Compositions

Compositions combine components and behaviors into more complete
interface solutions.

Examples:

- Timeline.
- Kanban Board.
- Data Table.
- Tree View.
- File Explorer.
- Workflow Builder.

Compositions are an important part of DC-UI's value: they package
reusable structure, state, interactions, and default presentation into
solutions for recurring interface requirements.

They should provide generic functionality without assuming the business
meaning of the information they display. For example, a Timeline should
handle event organization, ordering, indicators, and presentation
structure without knowing whether its events represent orders,
deliveries, medical records, or project activities.

Compositions should be visually coherent out of the box while leaving
content representation and application-specific meaning under consumer
control.

## 3. Technology Stack

### 3.1 Core Technologies

---

Technology Responsibility

---

React UI rendering and component model

TypeScript Static typing and public API contracts

Vite Development environment and production build

Tailwind CSS v4 Internal styling infrastructure

CSS Variables Public design token and theming interface

Base UI Internal headless primitives and complex
interactions

pnpm Package management

Vitest Testing environment

React Testing Component testing
Library

Storybook Component development and documentation

GitHub Actions Continuous integration

npm Package distribution

---

### 3.2 React Compatibility

React and React DOM should be configured as peer dependencies.

Initial compatibility target:

- React 18.
- React 19.

Both packages should also be available as development dependencies for
local development and testing.

The toolkit should remain framework-independent at the application
level, targeting React rather than being coupled to Next.js or another
specific React framework.

### 3.3 Base UI

Base UI will be used internally for headless primitives and complex
interaction requirements.

It may provide foundations for components such as:

- Dialog.
- Select.
- Popover.
- Combobox.
- Tooltip.
- Accordion.

Not every component needs to rely on Base UI. Simple visual components
can be implemented directly.

Base UI should remain an implementation detail. Its types and internal
APIs should not leak unnecessarily into the public DC-UI API.

The toolkit should preserve the flexibility to replace internal
dependencies without forcing consumers to change their application code.

### 3.4 Styling Infrastructure

DC-UI uses native CSS and CSS Custom Properties as its primary styling infrastructure.

Components are styled using public design tokens, component-specific CSS classes, and reusable styling patterns. The styling implementation remains independent of consumer-side CSS frameworks.

The production build distributes prebuilt component styles through explicit CSS entry points. Consuming applications do not need to install or configure Tailwind CSS to use DC-UI's default styling.

DC-UI provides the following styling capabilities:

- **Standalone:** prebuilt styles are provided by DC-UI and work without Tailwind CSS in the consuming application.
- **Tailwind Integration:** consumers already using Tailwind CSS v4 can expose DC-UI design tokens to Tailwind utilities while retaining DC-UI's default component styling.
- **Optional Fonts:** bundled font families can be loaded separately from the default component styles.

Tailwind CSS is an optional integration for consuming applications, not a dependency of the component styling implementation.

CSS Custom Properties and design tokens are the primary public visual customization interface.

The package must not inject styles implicitly when JavaScript components are imported. Stylesheet selection and distribution remain explicit and predictable.

---

## 4. Architecture

### 4.1 Architectural Organization

The source code should be organized by responsibility, separating foundations, visual components, interaction logic, and higher-level compositions.

Proposed structure:

```
dc-ui/
├── src/
│   ├── foundations/
│   │   ├── tokens/
│   │   │   ├── index.css
│   │   │   ├── borders.css
│   │   │   ├── breakpoints.css
│   │   │   ├── colors.css
│   │   │   ├── elevation.css
│   │   │   ├── layout.css
│   │   │   ├── radius.css
│   │   │   ├── spacing.css
│   │   │   └── typography.css
│   │   ├── themes/
│   │   │   ├── index.css
│   │   │   └── dc.css
│   │   ├── fonts/
│   │   │   └── index.css
│   │   └── icons/
│   │
│   ├── primitives/
│   │
│   ├── components/
│   │   ├── button/
│   │   │   ├── button.css
│   │   │   ├── button.test.tsx
│   │   │   ├── button.tsx
│   │   │   └── index.ts
│   │   └── ...
│   │
│   ├── behaviors/
│   ├── compositions/
│   ├── hooks/
│   ├── utils/
│   │
│   └── entries/
│       ├── index.ts
│       ├── button.ts
│       ├── all.css
│       ├── foundations.css
│       ├── fonts.css
│       └── tailwind.css
│
├── manifests/
│   ├── foundations.json
│   └── components/
│       └── button.json
│
├── scripts/
├── .storybook/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

The `entries` directory contains public distribution entry points, not component implementations. Component-specific styles remain alongside their respective components.

The `manifests` directory contains metadata describing modules, their source files, and their dependencies. These manifests support selective source installation through the DC-UI CLI.

Directories should be introduced as their corresponding functionality is implemented.

### 4.2 Component Architecture

Each component should have its own directory containing its
implementation, types, and public entry point.

Example:

```text
components/
└── button/
    ├── button.tsx
    ├── button.types.ts
    └── index.ts
```

The same organizational principle should be applied to behaviors and
compositions where appropriate.

### 4.3 Separation of Responsibilities

The architecture should maintain clear boundaries:

- Foundations provide design and styling infrastructure.
- Components provide reusable visual elements.
- Behaviors provide reusable interaction logic.
- Compositions combine these capabilities into complete interface
  solutions.
- Hooks and utilities provide shared internal functionality.

Avoid unnecessary dependencies between public modules.

Shared internal functionality should live in appropriate internal layers
rather than forcing unrelated public modules to depend on each other.

### 4.4 Generic Implementations

Solutions should be independent of application-specific business logic.

For example, a Timeline should receive generic event data and allow the
consumer to define how each event is rendered.

A Kanban Board should provide column organization, card positioning, and
movement mechanisms without assuming what the cards represent.

Application-specific data structures, validation rules, and business
processes should remain in the consuming application.

### 4.5 Composability and Extensibility

Public APIs should provide mechanisms for consumers to extend and
customize solutions.

Depending on the solution, these mechanisms may include:

- Compound components.
- Render props.
- Children and composition patterns.
- Custom content slots.
- Custom rendering functions.
- Event callbacks.
- Controlled and uncontrolled state.
- Custom styling and CSS Variables.

The appropriate API should be chosen according to each solution rather
than forcing every component into the same abstraction.

---

## 5. Package Architecture and Distribution

### 5.1 Distribution Model

The official distribution model is a centrally maintained npm package.

```bash
pnpm add dc-ui
```

Consumers use the public APIs exposed by the installed package. The
official npm package remains the canonical implementation of DC-UI
components, behaviors, and compositions.

This model allows improvements, bug fixes, and new capabilities to be
maintained in one place and adopted by consumers through intentional
package updates. Updates are not applied automatically: each consuming
application controls when it upgrades its dependency and which version
it installs.

DC-UI should not copy component source code into consuming applications
as its default installation strategy. This avoids creating independent
copies that gradually diverge and require consumers to manually merge
upstream fixes and features.

Consumers who need to own or substantially modify the implementation may
create a fork of the public repository and install that fork directly,
for example through GitHub or a private package registry. A fork is an
independent distribution: the consumer becomes responsible for
maintaining its modifications and integrating future upstream changes.

A future eject or source-copy mechanism is not part of the initial
scope.

### 5.2 Import Strategies

DC-UI should support two complementary import strategies.

**Centralized imports (Barrel Exports):**

```tsx
import { Button, Dialog, Input } from "dc-ui";
```

**Modular imports (Subpath Exports):**

```tsx
import { Button } from "dc-ui/button";
import { Dialog } from "dc-ui/dialog";
```

Both strategies must reference the same underlying implementation.
Consumers should be able to choose their preferred import style without
introducing duplicated source code or separate implementations.

The same principle should eventually apply to behaviors and
compositions.

### 5.3 Styling Distribution and CLI

JavaScript module distribution and stylesheet distribution are related but separate concerns.

Importing a component must not implicitly inject its CSS. Consumers explicitly select the stylesheets required by their application.

DC-UI provides the following CSS entry points:

| Entry point             | Responsibility                                        |
| ----------------------- | ----------------------------------------------------- |
| `dc-ui/all.css`         | Foundations and styles for all implemented components |
| `dc-ui/foundations.css` | Design tokens and theme definitions                   |
| `dc-ui/fonts.css`       | Optional bundled font families                        |
| `dc-ui/tailwind.css`    | Tailwind CSS v4 theme mappings                        |
| `dc-ui/button.css`      | Isolated Button styles                                |

The `all.css` entry point includes Foundations. Consumers should not import `foundations.css` alongside `all.css` unless they have a specific reason to do so.

Component-specific CSS entry points allow consumers to select individual component styles instead of loading the complete stylesheet.

The optional `fonts.css` entry point separates font loading from the default styling infrastructure. Consumers can use the system fonts or their own font families without importing DC-UI's bundled font stylesheet.

The `tailwind.css` entry point only exposes DC-UI design tokens through Tailwind's `@theme inline` directive. It does not import the complete Tailwind framework, Preflight, or component styles.

The DC-UI CLI should support module and stylesheet management for consumers who choose selective source installation. It should be able to:

- Initialize the DC-UI configuration.
- Selectively add or remove components and compositions.
- Resolve dependencies declared in module manifests.
- Resolve the Foundations and other dependencies required by selected modules.
- Maintain the selected module and stylesheet configuration.
- Avoid removing shared dependencies that are still required by other installed modules.

The CLI must not silently modify application files during package installation. Consumers explicitly run CLI commands to initialize or update their integration.

### 5.4 Styling Modes

DC-UI supports two complementary styling modes.

**Standalone**

- Works without Tailwind CSS in the consuming application.
- Uses prebuilt DC-UI component styles.
- Provides the default DC-UI visual identity.
- Allows customization through consumer-owned tokens and themes.
- Does not require Tailwind Preflight.

Example:

```
@import "dc-ui/all.css";
```

**Tailwind Integration**

- Targets consuming applications already using Tailwind CSS v4.
- Exposes DC-UI design tokens as Tailwind theme values and utilities.
- Retains the default DC-UI component styling.
- Does not require consumers to rebuild components using Tailwind classes.
- Does not include or duplicate Tailwind Preflight.

Example:

```
@import "tailwindcss";
@import "dc-ui/all.css";
@import "dc-ui/tailwind.css";
```

Both modes share the same design tokens and visual source of truth.

The Tailwind integration is an additional capability, not a replacement for DC-UI's prebuilt component styles. In Tailwind-enabled applications, the component stylesheet and Tailwind bridge are used together.

**Optional Fonts**

Font loading is independent of both styling modes.

Consumers who want to use the bundled DC-UI font families can import:

```
@import "dc-ui/fonts.css";
```

This stylesheet is not included in `all.css` or `foundations.css`.

Consumers may instead use their own fonts or system font stacks.

#### Additional Styling Principle

Both styling modes must use the same component implementations and default CSS styles.

DC-UI components must not depend on Tailwind-specific classes or runtime styling behavior. Tailwind integration only exposes DC-UI design tokens to the consumer's Tailwind environment.

The library's own component styles remain implemented and distributed as native CSS, regardless of the selected consumer styling mode.

### 5.5 Build Configuration

The production build should:

- Use Vite Library Mode.
- Generate ESM output.
- Support multiple JavaScript and CSS entry points.
- Preserve module boundaries where needed for tree-shaking.
- Generate TypeScript declaration files.
- Externalize React and React DOM.
- Distribute component styles through explicit package entry points.
- Preserve the Tailwind bridge as a standalone stylesheet without processing its `@theme inline` directive as ordinary CSS.
- Copy source files and manifests required by the selective installation workflow.
- Configure package exports for public JavaScript and CSS entry points.
- Avoid bundling unnecessary development dependencies.

CommonJS is not an initial requirement and can be evaluated later based on consumer needs.

### 5.6 Tree-Shaking

The package should support JavaScript tree-shaking through:

- ESM output.
- Named exports.
- Modular entry points.
- Avoidance of unnecessary side effects.
- Appropriate `sideEffects` configuration.

CSS selection is managed separately through the DC-UI CLI and generated
stylesheet. Tree-shaking behavior should be validated in a real
consuming application.

### 5.7 Package Configuration

Initial package decisions:

- Package name: `dc-ui`.
- Module format: ESM.
- License: MIT.
- Package manager: pnpm.
- Distribution registry: npm.
- React and React DOM: peer dependencies.
- Initial package visibility: private during development.

The package should remain private until it is ready for distribution.

Before the first npm publication, package metadata, exports, build
artifacts, dependencies, and licensing must be reviewed.

## 6. Design System and Theming

### 6.1 Token Architecture

DC-UI uses three conceptual token layers:

1.  Primitive Tokens.
2.  Semantic Tokens.
3.  Component Tokens.

Each layer has a distinct responsibility and dependency direction:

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

**Primitive Tokens**

Primitive tokens define raw design values without assigning contextual
meaning. Their categories and scales will be defined during the
implementation of the design foundations.

Examples of possible categories include colors, spacing, typography,
radius, and shadows. The exact scales, values, and naming details are
intentionally left for the corresponding implementation tasks.

Primitive tokens must not depend on semantic or component tokens.

**Semantic Tokens**

Semantic tokens express the purpose or role of a visual value rather
than its raw value.

Examples include primary, secondary, background, surface, text, border,
success, warning, danger, and info.

Semantic tokens should reference primitive tokens whenever appropriate.
They are the primary tokens consumed by DC-UI components.

**Component Tokens**

Component tokens provide component-specific customization points when
shared semantic tokens are not sufficient.

Examples may include button background, button radius, or card padding.

Component tokens are optional. Components should consume semantic tokens
by default and introduce component-specific tokens only when there is a
clear customization requirement.

Component tokens may reference semantic tokens. The token dependency
direction must not be reversed.

### 6.2 Token File Organization

The three token layers should be maintained in separate CSS files to
preserve separation of concerns and support future distribution
flexibility.

A central token entry point imports the layers in dependency order:

```text
foundations/
└── tokens/
    ├── colors.css
    ├── layout.css
    ├── typography.css
    └── index.css
```

The `index.css` file is responsible for importing the primitive,
semantic, and component token files in that order.

This organization may also support future selective distribution of
token layers. Such distribution must account for dependencies between
layers and will require corresponding package export and
styling-distribution decisions. Separate files alone do not guarantee
that a layer can be consumed independently.

The exact physical organization may evolve during implementation, but
the separation of responsibilities between the three layers should
remain.

### 6.3 Naming Conventions

All public DC-UI CSS Custom Properties must use the `--dc-` prefix.

The general naming structure is:

```text
--dc-{category}-{name}
```

Examples:

```css
--dc-color-primary;
--dc-color-background;
--dc-spacing-md;
--dc-radius-lg;
--dc-font-size-sm;
```

Naming conventions:

- Use `dc` first to identify DC-UI ownership.
- Use kebab-case.
- Use descriptive category and token names.
- Use semantic names for values consumed by components.
- Use scale-based names for primitive values.
- Avoid generic public names that may conflict with consumer styles.

The same ownership principle applies to DC-UI-specific HTML data
attributes, which use the `data-dc-` prefix. The theme selector
convention is `data-dc-theme`.

React component names do not need a `DC` prefix. Public component APIs
should use natural names such as `Button`, `Dialog`, and `Timeline`; the
package name and CSS namespace already identify the library.

### 6.4 CSS Custom Properties as the Public Customization API

CSS Custom Properties are the primary public interface for visual
customization.

Consumers should be able to customize DC-UI without modifying
distributed package files or files inside `node_modules`.

Default token definitions are distributed through the DC-UI package.
Consumers can override them in consumer-owned CSS files:

```css
:root {
  --dc-color-primary: #7c3aed;
  --dc-color-secondary: #475569;
}
```

Consumer overrides must be loaded after the corresponding DC-UI defaults
so that the consumer's declarations take precedence under the intended
cascade and selector scope.

The public token naming convention is part of the library API and should
be maintained consistently across compatible releases.

Consumer-owned token and theme files are the customization surface.
Generated library styles and files distributed by the package should not
be edited directly by consumers.

### 6.5 Themes and Appearance

The theme architecture must support at least the following theme
categories:

- **Light Theme:** the default light appearance.
- **Dark Theme:** an alternative dark appearance.
- **Additional Custom Themes:** additional visual themes, including
  themes defined by consumers.

Themes should override semantic token values rather than introduce
entirely different token names. Components should consume the same
semantic tokens regardless of the active theme.

Theme selection is expected to use a DC-UI-prefixed data attribute:

```html
<div data-dc-theme="dark">
  <!-- Application content -->
</div>
```

The theme mechanism, runtime switching behavior, provider API, and exact
theme implementation are not defined by this architecture document. They
will be addressed during the theme implementation work.

### 6.6 Tailwind CSS v4 Integration

DC-UI provides an optional integration with Tailwind CSS v4 through the `@theme inline` directive.

The integration is distributed through the `dc-ui/tailwind.css` package entry point.

Public DC-UI tokens retain the `--dc-` prefix. Tailwind theme variables follow Tailwind's required naming convention while preserving the DC-UI namespace.

Example:

```
@theme inline {
  --color-dc-primary: var(--dc-color-primary);
  --color-dc-secondary: var(--dc-color-secondary);
  --color-dc-background: var(--dc-color-background);
  --color-dc-surface: var(--dc-color-surface);
}
```

This enables utilities such as:

```
<div class="bg-dc-primary">
  <!-- Content -->
</div>
```

Integration principles:

- Tailwind variables reference DC-UI public tokens.
- Token values must not be duplicated unnecessarily.
- Tailwind mappings must preserve the DC-UI namespace.
- Tailwind integration must not change the public token naming convention.
- Consumers must be able to override the underlying DC-UI CSS Custom Properties.
- Tailwind integration must remain optional.
- The integration stylesheet must not include the complete Tailwind framework.
- The integration stylesheet must not import or duplicate Tailwind Preflight.
- The integration must not duplicate component styles already provided by DC-UI.
- The bridge must expose public design tokens through `@theme inline`.

Consumers using Tailwind CSS must import and configure Tailwind independently. DC-UI only provides the bridge between its public design tokens and Tailwind's theme system.

### 6.7 Customization and CSS Cascade

The theming and customization architecture must provide predictable
behavior between:

1.  Default primitive token values.
2.  Semantic token definitions.
3.  Optional component token definitions.
4.  Theme-specific semantic overrides.
5.  Consumer overrides.

CSS cascade, selector specificity, and stylesheet loading order must be
considered to ensure that consumer customizations work reliably.

Consumer overrides should remain in consumer-owned files and should not
require changes to generated library styles or package contents.

### 6.8 Future Theme Tools

A visual Theme Builder may be introduced in the documentation
environment in the future.

Potential capabilities may include selecting themes, previewing
components, customizing token values, and exporting consumer-owned CSS
Custom Properties.

This is a future capability and is not required for the initial theme
implementation.

---

## 7. Component and Solution Development

### 7.1 Development Philosophy

Solutions should be developed from reusable requirements rather than
from the needs of a single application.

A feature extracted from an existing project should be evaluated and
generalized before becoming part of DC-UI. The objective is not to
abstract every implementation, but to identify recurring problems that
justify a reusable solution.

DC-UI should own generic interface functionality and its default visual
presentation. Consuming applications should own business rules, data
meaning, and application-specific workflows.

### 7.2 Reusability Criteria

Before incorporating a new solution, consider:

- Can it work across different applications?
- Is it independent of specific business rules?
- Does it have a clear and understandable public API?
- Does it provide a coherent default presentation?
- Can consumers adapt its visual identity through tokens, themes, and
  supported styling APIs?
- Can consumers extend its content or behavior?
- Is its complexity justified by its reuse potential?
- Can it be maintained independently?

Solutions that are too specific to an application should remain in that
application.

### 7.3 Component Customization

Components should provide a complete default visual implementation
consistent with the DC-UI design system. Consumers should not need to
create wrappers or duplicate components merely to apply their brand
styles.

Visual customization should primarily use:

- Design tokens and CSS Variables.
- Theme presets and custom themes.
- Variants and sizes.
- Supported class name and style APIs when appropriate.

Consumers should also be able to customize component content and usage
through appropriate public APIs, which may include:

- Slots.
- Custom children.
- Compound components.
- Render props.
- Event callbacks.
- Controlled and uncontrolled state.

The public API should expose meaningful extension points without leaking
internal implementation details or forcing consumers to depend on
internal primitives.

### 7.4 Composition Customization

Compositions should provide generic functionality, a coherent default
structure, and presentation consistent with the DC-UI design system.

Their structural styling should remain customizable through design
tokens, CSS Variables, and supported styling APIs. Their content
presentation should remain under consumer control through slots, render
props, custom children, or equivalent APIs.

For example, a Timeline may provide:

- Event organization.
- Event ordering.
- Connection lines.
- Indicators.
- Orientation.
- Event states.
- Custom content rendering.

The consuming application should control what each event represents and
how its content is displayed.

A Kanban Board may provide columns, card organization, movement,
selection, and other generic interactions without assuming whether its
cards represent tasks, orders, tickets, or another business entity.

Compositions should not impose application-specific data models,
business rules, or domain representations.

### 7.5 Behavior Reuse

Behaviors should be designed to work independently whenever possible.

For example, drag and drop should not be restricted to the Kanban
composition. The same behavior may be reused in sortable lists, file
explorers, and other interfaces.

Behavior logic should remain independent of visual presentation whenever
practical, while exposing clear APIs that components and compositions
can consume.

### 7.6 Backward Compatibility and Feature Adoption

DC-UI should evolve without requiring consuming applications to adopt
every new capability immediately.

When introducing backward-compatible functionality:

- New optional features should be opt-in by default whenever
  practical.
- Omitting a new optional prop should preserve the previous behavior.
- New configuration props should have defaults that do not
  unexpectedly change existing presentation or interactions.
- A prop that configures a feature may itself enable that feature when
  this produces a clear and predictable API; avoid redundant boolean
  flags.
- Existing behavior should not be changed implicitly under the guise
  of adding an optional feature.

For example, a Kanban Board may introduce an optional WIP limit:

```tsx
<KanbanBoard columns={columns} items={items} />
```

Without a `wipLimit`, the board retains its previous behavior. A
consumer can opt into the new capability by providing:

```tsx
<KanbanBoard columns={columns} items={items} wipLimit={5} />
```

An explicit boolean prop should be introduced when enabling a capability
is meaningfully separate from configuring it.

Bug fixes and security or accessibility improvements should be applied
according to their impact and compatibility. Breaking changes must be
handled through semantic versioning and documented migration guidance.

## 8. Testing and Quality

### 8.1 Testing Stack

- Vitest.
- React Testing Library.
- Appropriate DOM testing environment.

### 8.2 Testing Strategy

Testing should cover:

- Component rendering.
- Component interactions.
- Behavior logic.
- Composition functionality.
- Controlled and uncontrolled state.
- Customization mechanisms.
- Accessibility requirements.
- Public API contracts.

Complex behaviors should be tested independently from their visual
implementations whenever possible.

### 8.3 Quality Standards

The toolkit should prioritize:

- TypeScript strict mode.
- Accessible interaction patterns.
- Keyboard navigation.
- Predictable component behavior.
- Consistent APIs.
- Reliable production builds.
- Compatibility with supported React versions.

---

## 9. Documentation and Development Experience

### 9.1 Storybook

Storybook will be the primary environment for isolated development and
interactive documentation.

It should provide:

- Component catalog.
- Stories and variants.
- Props and controls.
- Interactive examples.
- Accessibility testing.
- Component usage documentation.
- Visual previews.
- Behavior demonstrations.
- Composition examples.

Storybook should cover more than basic visual components. Behaviors and
compositions should also have dedicated demonstrations.

### 9.2 Future Documentation Website

A dedicated documentation website may be introduced later.

Fumadocs is a potential option for this purpose.

Its responsibilities could include:

- Installation guides.
- Getting started.
- Architecture documentation.
- Theming guides.
- API references.
- Usage examples.
- Design system documentation.
- Advanced behavior and composition guides.

Storybook remains the primary component development and interactive
preview environment.

---

## 10. Continuous Integration and Development Workflow

### 10.1 CI

GitHub Actions should validate changes automatically.

The CI workflow should include:

- Dependency installation using pnpm.
- TypeScript type checking.
- Automated tests.
- Production build validation.

The workflow should run on relevant pushes and pull requests targeting
`main`.

### 10.2 Branch Strategy

Use a lightweight GitHub Flow strategy.

- `main`: stable integration branch.
- `feature/*`: new functionality.
- `fix/*`: bug fixes.
- `chore/*`: maintenance and configuration.
- `docs/*`: documentation changes.

Changes should be integrated through Pull Requests once the initial
project setup is complete.

### 10.3 Versioning and Releases

Use semantic versioning for published package releases.

- Major: breaking API changes.
- Minor: backward-compatible functionality.
- Patch: backward-compatible fixes.

New optional capabilities should preserve existing behavior by default
whenever practical. Consumers control when to upgrade the npm
dependency; package updates must not be treated as automatic changes to
their applications.

The milestone roadmap represents development stages and does not
necessarily need to correspond exactly to published npm versions.

---

## 11. Roadmap

### v0.1 --- Project Foundation

Establish the technical foundation of the project.

Scope:

- Project infrastructure.
- React and TypeScript configuration.
- Vite library build.
- Tailwind CSS v4 integration.
- Base UI integration.
- Package architecture and exports.
- Testing environment.
- CI workflow.

**Deliverable:** A functional and properly configured React toolkit
project, ready for development.

### v0.2 --- Design Foundations

Define the design system foundations.

Scope:

- Design token architecture.
- Primitive tokens.
- Semantic tokens.
- Typography and layout foundations.
- Theme presets.
- Light and dark appearance.
- Consumer customization mechanisms.

**Deliverable:** A flexible design foundation with reusable tokens,
theme presets, and a working customization system.

### v0.3 --- Core Components

Develop the initial reusable interface components.

Scope:

- Core visual components.
- Interactive components.
- Consistent component APIs.
- Accessibility.
- Styling and customization.
- Initial component tests.

**Deliverable:** A functional set of reusable UI components ready for
integration into React applications.

### v0.4 --- Documentation

Establish the documentation and component development environment.

Scope:

- Storybook configuration.
- Component stories.
- Interactive examples.
- API documentation.
- Usage guidelines.
- Theming documentation.
- Accessibility examples.

**Deliverable:** A comprehensive interactive documentation and
development environment.

### v1.0 --- First Release

Prepare the toolkit for its first stable distribution.

Scope:

- Review public APIs.
- Validate package exports.
- Validate TypeScript declarations.
- Verify tree-shaking.
- Review dependencies and licensing.
- Validate production CSS distribution.
- Complete documentation.
- Validate compatibility with supported React versions.
- Prepare npm publication.

**Deliverable:** The first stable, documented, and publishable DC-UI
release.

### Future Development

After the initial release, the toolkit may expand into additional areas:

- Advanced behaviors.
- Complex compositions.
- Drag and drop solutions.
- Kanban Board.
- Data Table.
- Timeline.
- Tree View.
- File Explorer.
- Workflow Builder.
- Theme Builder.
- DC-UI CLI improvements for module and stylesheet management.
- Additional documentation tools.

These capabilities should be prioritized according to real-world reuse
opportunities and should not unnecessarily delay the first stable
release.

---

## 12. Project Governance

### 12.1 Repository

The project is maintained in a public GitHub repository.

The repository should contain:

- Source code.
- Documentation.
- Architecture decisions.
- Tests.
- Build configuration.
- CI workflows.
- License information.

### 12.2 Project Management

GitHub Projects is used to manage development activities.

The board tracks:

- Backlog.
- Prioritized.
- In Progress.
- Review.
- Done.

GitHub Issues represent individual tasks and deliverables, while
milestones organize development into broader project stages.

### 12.3 Documentation Responsibilities

Keep project documentation separated by purpose:

- `README.md`: Public project introduction, installation, overview,
  and quick start.
- `PROJECT.md`: Product vision, architecture, technical decisions,
  principles, and roadmap.
- Storybook: Interactive component and solution documentation.
- GitHub Issues: Individual development tasks and acceptance criteria.

---

## 13. Guiding Principle

DC-UI should evolve through real development needs.

Every reusable solution should be designed to reduce duplicated work,
improve consistency, and provide a reliable foundation for future
applications.

The toolkit should own generic interface functionality while allowing
each consuming application to retain control over its business logic,
content, and visual identity.

**Build once, reuse across projects, and improve continuously.**

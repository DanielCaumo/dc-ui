# DC-UI — Design Code

> Design Code — Where design becomes code.

A modular, customizable React UI toolkit built around reusable components, accessible primitives, design foundations, and composable interface solutions.

---

## 1. Project Overview

### 1.1 Identity

| Property         | Description                          |
| ---------------- | ------------------------------------ |
| Project          | DC-UI (Design Code)                  |
| Type             | React UI Toolkit                     |
| Primary language | TypeScript                           |
| Styling          | Native CSS and CSS Custom Properties |
| Package manager  | pnpm                                 |
| Monorepo         | pnpm workspaces                      |
| Package registry | npm                                  |
| License          | MIT                                  |
| Repository       | GitHub                               |

### 1.2 Vision

DC-UI is a React UI toolkit for building consistent applications through reusable, visually complete components, accessible interaction primitives, and higher-level interface solutions.

Its purpose is not simply to provide building blocks. DC-UI aims to deliver interface solutions that are ready to use, coherent with a shared design system, and maintained as a central product.

Consuming applications should be able to adopt these solutions without recreating their visual implementation or maintaining application-specific wrappers solely to apply a brand identity.

The toolkit is designed around recurring problems found in real applications. Generic solutions can be extracted, refined, and incorporated into DC-UI so they can evolve centrally and be reused across projects.

### 1.3 Purpose

DC-UI reduces duplicated interface implementation and maintenance across React applications.

It provides:

- A consistent design system with usable visual defaults.
- Accessible primitives and reusable interaction foundations.
- Components with complete, coherent styling.
- Reusable behaviors that can support different interface solutions.
- Compositions that solve more complete interface requirements.
- Customization mechanisms that let consumers adapt the toolkit to their visual identity and application needs.
- Independently installable packages that allow consumers to adopt only the modules they need.

The consuming application retains ownership of its business rules, data, content, and application-specific workflows.

DC-UI owns generic interface functionality, reusable interaction patterns, and its default presentation.

Visual customization should primarily happen through design tokens, themes, component variants, and supported styling APIs.

Consumers should not need to fork or wrap every component simply to apply their brand.

### 1.4 Core Principles

- **Generic by Default:** Solutions should not depend on specific business domains or application requirements.
- **Visually Complete by Default:** Components and compositions should provide coherent, usable presentation consistent with the DC-UI design system.
- **Accessible by Default:** Public components should follow accessible interaction patterns and appropriate semantic HTML.
- **Composable:** Smaller components, primitives, and behaviors should be combinable into more complex solutions.
- **Customizable:** Consumers should be able to adapt visual identity, themes, content, and supported presentation details.
- **Extensible:** Consumers should be able to provide custom content, elements, callbacks, and additional functionality through explicit public APIs.
- **Reusable:** Solutions should be designed to work across different applications and contexts.
- **Modular:** Independent solutions should be distributed as independent packages whenever appropriate.
- **Centrally Maintained:** Official npm packages should remain the canonical implementations of DC-UI.
- **Predictable:** Package dependencies, styling behavior, public APIs, and updates should be explicit.
- **Backward Compatible Where Possible:** New optional capabilities should preserve existing behavior by default.
- **Maintainable:** Internal implementation details should remain encapsulated, allowing solutions to evolve without unnecessarily breaking consumer applications.

---

## 2. Product Architecture

DC-UI is organized around five complementary areas.

### 2.1 Foundations

Foundations provide the shared design system and visual infrastructure used throughout the toolkit.

Responsibilities include:

- Primitive design tokens.
- Semantic design tokens.
- Optional component-level tokens.
- Typography.
- Spacing and sizing scales.
- Border radius.
- Shadows and elevation.
- Theme presets.
- Light and dark appearances.
- CSS Custom Properties.
- Tailwind CSS v4 token integration.

Foundations establish the visual identity and shared rules that make components consistent.

They should offer useful defaults while allowing consuming applications to adapt the system to their own brand without modifying distributed component implementations.

Foundations belong to the `dc-ui` base package. They are not distributed as an independent component package.

### 2.2 Primitives

Primitives are reusable, accessible building blocks that provide fundamental interface functionality without imposing a complete component presentation.

They may provide:

- Semantic and accessible HTML structures.
- Keyboard interaction.
- Focus management.
- Interaction state.
- ARIA attributes.
- Reusable low-level APIs.
- Headless behavior.

Examples include:

- Button primitive.
- Checkbox primitive.
- Dialog primitive.
- Popover primitive.
- Select primitive.

Primitives should remain reusable independently of their styled component counterparts.

A primitive may be exposed through a dedicated package entry point when the package provides both primitive and styled APIs.

### 2.3 Components

Components are reusable interface elements that provide standardized presentation and interaction.

They may be built from primitives and may rely on internal headless libraries for accessibility and interaction logic.

Examples include:

- Button.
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

Components should provide:

- Consistent public APIs.
- Accessible interaction patterns.
- Complete visual defaults.
- Predictable behavior.
- Customization through tokens, themes, variants, and supported styling APIs.
- Independence from application-specific business logic.

A component package may expose separate public entry points for its primitives and styled components.

### 2.4 Behaviors

Behaviors provide reusable interaction logic and functionality that can be applied to different interface implementations.

They are not necessarily visual components.

A behavior may expose hooks, utilities, state management, or headless interaction mechanisms.

Examples include:

- Drag and Drop.
- Sortable Lists.
- Multi-selection.
- Resizable Panels.
- Keyboard Navigation.
- Virtualization.
- Infinite Scroll.
- Undo and Redo.

Behaviors should be reusable independently or combined with components and compositions.

Whenever possible, their logic should remain independent of visual presentation.

### 2.5 Compositions

Compositions combine components and behaviors into more complete interface solutions.

Examples include:

- Timeline.
- Kanban Board.
- Data Table.
- Tree View.
- File Explorer.
- Workflow Builder.

Compositions are an important part of DC-UI's value: they package reusable structure, state, interactions, and default presentation into solutions for recurring interface requirements.

They should provide generic functionality without assuming the business meaning of the information they display.

For example, a Timeline should handle event organization, ordering, indicators, and presentation structure without knowing whether its events represent orders, deliveries, medical records, or project activities.

Compositions should be visually coherent out of the box while leaving content representation and application-specific meaning under consumer control.

---

## 3. Technology Stack

### 3.1 Core Technologies

| Technology            | Responsibility                                        |
| --------------------- | ----------------------------------------------------- |
| React                 | UI rendering and component model                      |
| TypeScript            | Static typing and public API contracts                |
| Vite                  | Package development and production builds             |
| Native CSS            | Component styling and visual presentation             |
| CSS Custom Properties | Public design tokens and customization interface      |
| Tailwind CSS v4       | Optional consumer-side token integration              |
| Base UI               | Internal headless primitives and complex interactions |
| pnpm                  | Package management and workspace orchestration        |
| Vitest                | Testing environment                                   |
| React Testing Library | Component testing                                     |
| axe-core              | Accessibility testing                                 |
| Storybook             | Component development and interactive documentation   |
| GitHub Actions        | Continuous integration                                |
| npm                   | Package distribution                                  |

### 3.2 React Compatibility

React and React DOM should be configured as peer dependencies of packages that directly use them.

Initial compatibility target:

- React 18.
- React 19.

Both versions should also be available as development dependencies for local development and testing.

The toolkit targets React rather than being coupled to Next.js or another specific React framework.

### 3.3 Base UI

Base UI is an internal dependency for headless primitives and complex interaction requirements.

It may provide foundations for components such as:

- Dialog.
- Select.
- Popover.
- Combobox.
- Tooltip.
- Accordion.

Not every component needs to rely on Base UI. Simple visual components can be implemented directly.

Base UI should remain an implementation detail.

Its types and internal APIs should not leak unnecessarily into the public DC-UI API.

The toolkit should preserve the flexibility to replace internal dependencies without forcing consumers to change their application code.

### 3.4 Styling Infrastructure

DC-UI uses native CSS and CSS Custom Properties as its primary styling infrastructure.

Components are styled using:

- Public design tokens.
- Component-specific CSS classes.
- Reusable styling patterns.
- CSS cascade and custom properties.
- Explicit package stylesheet exports.

The styling implementation remains independent of consumer-side CSS frameworks.

Consuming applications do not need to install or configure Tailwind CSS to use DC-UI's default component styling.

Tailwind CSS v4 is an optional integration that exposes DC-UI design tokens to applications already using Tailwind.

Tailwind is not used to implement the library's component styles.

### 3.5 Fonts

DC-UI may distribute optional bundled font families through the base package.

Font loading is independent of Foundations and component styles.

Consumers may use the bundled fonts, their own fonts, or system font stacks.

Importing the Foundations stylesheet must not implicitly load the optional font bundle.

---

## 4. Repository Architecture

### 4.1 Monorepo Organization

The DC-UI repository uses a pnpm monorepo.

The workspace contains:

- The shared base package.
- Independently distributable module packages.
- Shared development and testing infrastructure.
- Documentation and project configuration.

The base package and module packages have independent package manifests, build configurations, and distribution outputs.

### 4.2 Package Structure

The conceptual repository structure is:

```text

dc-ui/
├── packages/
│   ├── dc-ui/
│   │   ├── src/
│   │   │   ├── entries/
│   │   │   └── foundations/
│   │   ├── cli/
│   │   │   ├── commands/
│   │   │   ├── templates/
│   │   │   └── index.mjs
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   ├── button/
│   │   ├── src/
│   │   │   ├── primitives/
│   │   │   ├── components/
│   │   │   └── index.ts
│   │   ├── package.json
│   │   ├── tsconfig.build.json
│   │   └── vite.config.ts
│   │
│   ├── accordion/
│   └── ...
│
├── docs/
├── .github/
├── src/
│   └── test/
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
└── vite.config.ts
```

The structure may evolve as the project grows.

The root package is a private workspace environment. It provides shared development dependencies, scripts, testing infrastructure, and repository-level configuration.

It is not the package consumers install.

### 4.3 Base Package: `dc-ui`

The base package provides shared infrastructure used throughout the toolkit.

Responsibilities include:

- Foundations.
- Primitive and semantic design tokens.
- Official theme presets.
- Typography infrastructure.
- Optional bundled fonts.
- Shared runtime functionality when required.
- Shared internal utilities where appropriate.
- Public Foundations CSS entry points.
- Tailwind integration stylesheet.
- DC-UI-specific project configuration tools.

Foundations are an integral part of the base package and are not distributed as an independent package.

The base package must not depend on individual component packages.

This prevents circular dependencies and allows modules to be installed independently.

### 4.4 Module Packages: `@dc-ui/*`

Each independently distributable module is published as its own npm package under the `@dc-ui` scope.

Examples:

- `@dc-ui/button`
- `@dc-ui/accordion`
- `@dc-ui/input`
- `@dc-ui/dialog`

Packages may represent primitives, components, behaviors, hooks, utilities, or compositions.

Each package owns its:

- Implementation.
- Public API.
- Type declarations.
- Stylesheets.
- Tests.
- Build configuration.
- Package metadata.

Modules declare their dependencies through their own `package.json`.

### 4.5 Package Boundaries

All library implementations and resources must be consumed from installed packages in `node_modules`.

The library must not copy its component source code, primitives, behaviors, hooks, utilities, or other implementation files into the consuming application's source directory.

Consumer-owned customization files are the exception.

Examples include:

- Token overrides.
- Custom theme definitions.
- Consumer-specific styling configuration.

These files belong to the consuming application because they represent application-owned customization rather than library implementation.

### 4.6 Component Package Organization

Component packages should separate primitives from styled components.

Example:

```text
packages/
└── button/
    ├── src/
    │   ├── primitives/
    │   │   └── index.ts
    │   ├── components/
    │   │   ├── button.tsx
    │   │   ├── button.css
    │   │   └── index.ts
    │   └── index.ts
    ├── package.json
    └── vite.config.ts
```

The `primitives` and `components` directories represent different public API responsibilities.

They are not independent npm packages.

A package may expose:

- Its default public entry point.
- A primitives entry point.
- A components entry point.
- Standalone CSS exports when appropriate.

The package's public exports must be explicitly declared in its `package.json`.

### 4.7 Separation of Responsibilities

- **Foundations:** Shared design system and styling infrastructure, distributed through `dc-ui`.
- **Primitives:** Accessible, low-level building blocks.
- **Components:** Reusable visual elements with complete presentation and public APIs.
- **Behaviors:** Reusable interaction logic and functionality.
- **Compositions:** Complete interface solutions combining components and behaviors.
- **Hooks and Utilities:** Shared or specialized functionality, distributed according to their purpose and reuse requirements.

Avoid unnecessary dependencies between public modules.

Shared internal functionality should live in appropriate internal layers rather than forcing unrelated public modules to depend on each other.

The base package must not depend on individual module packages.

---

## 5. Package Distribution

### 5.1 Distribution Model

DC-UI follows a modular npm distribution model.

The toolkit consists of:

- A base package named `dc-ui`.
- Independently installable module packages under the `@dc-ui` scope.

The base package contains Foundations and shared infrastructure.

Components, primitives, behaviors, hooks, utilities, and compositions are distributed through their respective module packages.

Example installation:

```bash
pnpm add @dc-ui/button
```

Installing a module automatically installs its required dependencies, including a compatible version of `dc-ui`.

Consumers do not need to install the base package separately when it is already declared as a dependency of the requested module.

Multiple modules can be installed in a single command:

```bash
pnpm add @dc-ui/button @dc-ui/accordion
```

The package manager is responsible for resolving, installing, updating, and removing package dependencies.

### 5.2 Dependency Declaration

The base package is declared as a regular dependency of modules that require its infrastructure.

Example:

```json
{
  "name": "@dc-ui/button",
  "version": "0.1.0",
  "dependencies": {
    "dc-ui": "^0.1.0"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0"
  }
}
```

The exact dependency range must reflect the compatibility policy of the published release.

React and React DOM remain peer dependencies of packages that directly use them.

Additional module dependencies should be declared only when required.

### 5.3 Dependency Management

Package dependencies are defined in package manifests.

The package manager is the source of truth for:

- Dependency resolution.
- Installation.
- Dependency updates.
- Dependency removal.
- Version compatibility.
- Multiple compatible or incompatible package versions.

DC-UI must not maintain a second, conflicting source of truth for installed npm dependencies.

The CLI must not replace the package manager's dependency-resolution responsibilities.

### 5.4 Versioning and Compatibility

DC-UI uses semantic versioning for the base package and all independently distributed modules.

The compatibility policy is:

- Modules within the same major release line must declare compatible major versions of the base package.
- A new major version of the base package may introduce breaking changes to shared APIs.
- Modules supporting the new major must declare the corresponding compatible base package range.
- Consumers may install modules from different major release lines when their dependency requirements allow it.

Example:

```text
@dc-ui/button@1.5.0
└── dc-ui@^1.0.0

@dc-ui/accordion@2.1.0
└── dc-ui@^2.0.0
```

In this situation, the package manager may install two versions of `dc-ui` in the same consuming application.

This is expected behavior and allows consumers to migrate between major versions gradually rather than requiring all modules to be upgraded simultaneously.

Compatible modules should share a single compatible base package installation whenever possible.

Package updates must remain explicit and controlled by the consuming application.

Installing a new module must not automatically upgrade unrelated modules.

### 5.5 Import Strategy

DC-UI uses modular package imports as its official public import strategy.

Example:

```tsx
import { Button } from "@dc-ui/button";
```

Each package exposes its own public API and associated type declarations.

Packages may provide separate entry points for primitives and styled components:

```tsx
import { ButtonPrimitive } from "@dc-ui/button/primitives";
import { Button } from "@dc-ui/button/components";
```

The exact exported names depend on each package's public API.

The package architecture must avoid requiring the base package to import or re-export every available module.

A centralized barrel package that depends on every module is not part of the initial distribution model.

---

## 6. Styling Distribution

### 6.1 Styling Principles

JavaScript module distribution and stylesheet distribution are related but separate concerns.

DC-UI provides two complementary ways to consume component styles:

1. Automatic stylesheet inclusion through component JavaScript entry points.
2. Explicit stylesheet imports through standalone CSS exports.

The two approaches must reference the same underlying component styles.

### 6.2 Component Styles

Component JavaScript entry points automatically include their associated CSS.

This ensures that component styles are loaded when the component is imported.

Example:

```tsx
import { Button } from "@dc-ui/button";
```

Consumers do not need to import a separate stylesheet for the standard component entry point.

Packages should also expose standalone CSS entry points for applications that need direct control over stylesheet loading.

Example:

```css
@import "@dc-ui/button/components.css";
```

The exact CSS export names are defined by each package's public exports.

Consumers should not need to duplicate or rebuild the component's styling implementation.

### 6.3 Base Package CSS Entry Points

The base package provides shared styling infrastructure through independent CSS exports.

| Entry point             | Responsibility                      |
| ----------------------- | ----------------------------------- |
| `dc-ui/foundations.css` | Design tokens and theme definitions |
| `dc-ui/fonts.css`       | Optional bundled font families      |
| `dc-ui/tailwind.css`    | Tailwind CSS v4 theme mappings      |

Foundations must not implicitly load optional bundled fonts.

The Tailwind stylesheet exposes DC-UI design tokens through Tailwind's `@theme inline` directive.

It does not include the complete Tailwind framework, Preflight, or component styles.

### 6.4 Usage Examples

Standard component imports:

```tsx
import { Button } from "@dc-ui/button";
```

Shared Foundations:

```css
@import "dc-ui/foundations.css";
```

Optional fonts:

```css
@import "dc-ui/fonts.css";
```

Explicit component stylesheet control:

```css
@import "dc-ui/foundations.css";
@import "@dc-ui/button/components.css";
```

The exact import strategy depends on whether the consumer prefers automatic component stylesheet inclusion or explicit stylesheet management.

### 6.5 Standalone Styling Mode

The standalone mode:

- Works without Tailwind CSS in the consuming application.
- Uses prebuilt DC-UI stylesheets.
- Provides the default DC-UI visual identity.
- Allows customization through consumer-owned tokens and themes.
- Does not require Tailwind Preflight.

### 6.6 Tailwind Integration

The Tailwind integration:

- Targets consuming applications already using Tailwind CSS v4.
- Exposes DC-UI design tokens as Tailwind theme values and utilities.
- Retains the default DC-UI component styling.
- Does not require consumers to rebuild components using Tailwind classes.
- Does not include or duplicate Tailwind Preflight.

Example:

```css
@import "tailwindcss";
@import "dc-ui/foundations.css";
@import "dc-ui/tailwind.css";
```

Both styling modes share the same design tokens and visual source of truth.

Tailwind integration is an additional capability, not a replacement for DC-UI's prebuilt component styles.

### 6.7 Optional Fonts

Font loading is independent of both styling modes.

Consumers who want to use the bundled DC-UI font families can import:

```css
@import "dc-ui/fonts.css";
```

Consumers may instead use their own fonts or system font stacks.

### 6.8 CSS Customization

CSS Custom Properties are the primary public interface for visual customization.

Consumers should be able to customize DC-UI without modifying distributed package files or files inside `node_modules`.

Default token definitions are distributed through the base package.

Consumers can override them in consumer-owned CSS files:

```css
:root {
  --dc-color-primary: #7c3aed;
  --dc-color-secondary: #475569;
}
```

Consumer overrides must be loaded after the corresponding DC-UI defaults so that the consumer's declarations take precedence under the intended cascade and selector scope.

Component-level customization may also use documented variants, sizes, class names, styles, and supported CSS custom properties.

---

## 7. Design System and Theming

### 7.1 Token Architecture

DC-UI uses three conceptual token layers:

1. Primitive Tokens.
2. Semantic Tokens.
3. Component Tokens.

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

### 7.2 Primitive Tokens

Primitive tokens define raw design values without assigning contextual meaning.

Examples of possible categories include:

- Colors.
- Spacing.
- Typography.
- Radius.
- Shadows.
- Sizing.

Primitive tokens must not depend on semantic or component tokens.

### 7.3 Semantic Tokens

Semantic tokens express the purpose or role of a visual value rather than its raw value.

Examples include:

- Primary.
- Secondary.
- Background.
- Surface.
- Text.
- Border.
- Success.
- Warning.
- Danger.
- Info.

Semantic tokens should reference primitive tokens whenever appropriate.

They are the primary tokens consumed by DC-UI components.

### 7.4 Component Tokens

Component tokens provide component-specific customization points when shared semantic tokens are not sufficient.

Examples may include:

- Button background.
- Button radius.
- Card padding.

Component tokens are optional.

Components should consume semantic tokens by default and introduce component-specific tokens only when there is a clear customization requirement.

Component tokens may reference semantic tokens. The token dependency direction must not be reversed.

### 7.5 Token Naming

All public DC-UI CSS Custom Properties must use the `--dc-` prefix.

General naming structure:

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

DC-UI-specific HTML data attributes use the `data-dc-` prefix.

The theme selector convention is `data-dc-theme`.

React component names do not need a `DC` prefix. Public component APIs should use natural names such as `Button`, `Dialog`, and `Timeline`.

### 7.6 Token File Organization

The internal token structure should preserve separation of concerns and establish a clear dependency structure.

A conceptual organization is:

```text
foundations/
└── tokens/
    ├── breakpoints.css
    ├── colors.css
    ├── typography.css
    └── index.css
```

A central token entry point imports the layers in dependency order.

All tokens are part of the Foundations system and are distributed through the `dc-ui` base package.

The internal separation of token files does not imply independent package distribution.

### 7.7 Themes and Appearance

The theme architecture must support:

- A default theme.
- Light appearance.
- Dark appearance.
- Additional official theme presets.
- Consumer-defined custom themes.

Themes should override semantic token values rather than introduce entirely different token names.

Components should consume the same semantic tokens regardless of the active theme.

Theme selection uses a DC-UI-prefixed data attribute:

```html
<div data-dc-theme="ocean" data-dc-appearance="dark">
  <!-- Application content -->
</div>
```

The exact runtime switching behavior and provider API may evolve as the theme implementation develops.

### 7.8 Consumer Customization

Consumer-owned token and theme files are the customization surface.

They belong to the consuming application and must not be stored by modifying distributed package files.

A conceptual consumer structure is:

```text
src/
└── styles/
    ├── dc-ui-tokens.css
    └── dc-ui-themes/
        ├── index.css
        └── corporate.css
```

The library's official theme definitions remain distributed through installed packages.

Custom theme definitions belong to the consumer.

### 7.9 Tailwind CSS v4 Integration

DC-UI provides an optional integration with Tailwind CSS v4 through the `@theme inline` directive.

The integration is distributed through `dc-ui/tailwind.css`.

Public DC-UI tokens retain the `--dc-` prefix.

Tailwind theme variables follow Tailwind's required naming convention while preserving the DC-UI namespace.

Example:

```css
@theme inline {
  --color-dc-primary: var(--dc-color-primary);
  --color-dc-secondary: var(--dc-color-secondary);
  --color-dc-background: var(--dc-color-background);
  --color-dc-surface: var(--dc-color-surface);
}
```

This enables utilities such as:

```tsx
<div className="bg-dc-primary">
  <!-- Content -->
</div>
```

Integration principles:

- Tailwind variables reference DC-UI public tokens.
- Token values must not be duplicated unnecessarily.
- Tailwind mappings must preserve the DC-UI namespace.
- Consumers must be able to override the underlying DC-UI CSS Custom Properties.
- Tailwind integration must remain optional.
- The integration stylesheet must not include the complete Tailwind framework.
- The integration stylesheet must not import or duplicate Tailwind Preflight.
- The integration must not duplicate component styles already provided by DC-UI.
- The bridge must expose public design tokens through `@theme inline`.

Consumers using Tailwind CSS must import and configure Tailwind independently.

DC-UI only provides the bridge between its public design tokens and Tailwind's theme system.

---

## 8. Component and Solution Development

### 8.1 Development Philosophy

Solutions should be developed from reusable requirements rather than from the needs of a single application.

A feature extracted from an existing project should be evaluated and generalized before becoming part of DC-UI.

The objective is not to abstract every implementation, but to identify recurring problems that justify a reusable solution.

DC-UI should own generic interface functionality and its default visual presentation.

Consuming applications should own business rules, data meaning, and application-specific workflows.

### 8.2 Reusability Criteria

Before incorporating a new solution, consider:

- Can it work across different applications?
- Is it independent of specific business rules?
- Does it have a clear and understandable public API?
- Does it provide a coherent default presentation?
- Can consumers adapt its visual identity through tokens, themes, and supported styling APIs?
- Can consumers extend its content or behavior?
- Is its complexity justified by its reuse potential?
- Can it be maintained independently?

Solutions that are too specific to an application should remain in that application.

### 8.3 Component Customization

Components should provide a complete default visual implementation consistent with the DC-UI design system.

Consumers should not need to create wrappers or duplicate components merely to apply their brand styles.

Visual customization should primarily use:

- Design tokens and CSS Variables.
- Theme presets and custom themes.
- Variants and sizes.
- Supported class name and style APIs.

Consumers should also be able to customize component content and usage through appropriate public APIs, which may include:

- Slots.
- Custom children.
- Compound components.
- Render props.
- Event callbacks.
- Controlled and uncontrolled state.

The public API should expose meaningful extension points without leaking internal implementation details or forcing consumers to depend on internal primitives.

### 8.4 Composition Customization

Compositions should provide generic functionality, a coherent default structure, and presentation consistent with the DC-UI design system.

Their structural styling should remain customizable through design tokens, CSS Variables, and supported styling APIs.

Their content presentation should remain under consumer control through slots, render props, custom children, or equivalent APIs.

For example, a Timeline may provide:

- Event organization.
- Event ordering.
- Connection lines.
- Indicators.
- Orientation.
- Event states.
- Custom content rendering.

The consuming application should control what each event represents and how its content is displayed.

A Kanban Board may provide columns, card organization, movement, selection, and other generic interactions without assuming whether its cards represent tasks, orders, tickets, or another business entity.

Compositions should not impose application-specific data models, business rules, or domain representations.

### 8.5 Behavior Reuse

Behaviors should be designed to work independently whenever possible.

For example, drag and drop should not be restricted to the Kanban composition.

The same behavior may be reused in sortable lists, file explorers, and other interfaces.

Behavior logic should remain independent of visual presentation whenever practical, while exposing clear APIs that components and compositions can consume.

### 8.6 Backward Compatibility

DC-UI should evolve without requiring consuming applications to adopt every new capability immediately.

When introducing backward-compatible functionality:

- New optional features should be opt-in by default whenever practical.
- Omitting a new optional prop should preserve the previous behavior.
- New configuration props should have defaults that do not unexpectedly change existing presentation or interactions.
- A prop that configures a feature may itself enable that feature when this produces a clear and predictable API.
- Avoid redundant boolean flags.
- Existing behavior should not be changed implicitly under the guise of adding an optional feature.

Bug fixes and security or accessibility improvements should be applied according to their impact and compatibility.

Breaking changes must be handled through semantic versioning and documented migration guidance.

---

## 9. CLI and Project Configuration

### 9.1 Purpose

The DC-UI CLI is intended to help consumers configure and customize the toolkit within their applications.

Its responsibilities are related to DC-UI-specific configuration, not npm package management.

### 9.2 Responsibilities

The CLI may support:

- Initializing DC-UI consumer configuration.
- Creating consumer-owned token override files.
- Managing theme configuration.
- Creating and managing custom themes.
- Listing available official themes.
- Inspecting DC-UI-specific configuration.
- Validating consumer customization files.

### 9.3 Package Management Boundary

The CLI must not replace the package manager.

Package installation, dependency resolution, package updates, and package removal remain the responsibility of pnpm, npm, or the package manager used by the consumer.

The CLI must not:

- Copy component implementations into consumer source directories.
- Copy library primitives, hooks, behaviors, or utilities into consumer source directories.
- Maintain a competing registry of installed npm dependencies.
- Duplicate the package manager's dependency-resolution responsibilities.

Official library assets remain inside installed packages in `node_modules`.

Consumer-owned customization files may remain in the consumer's source directory.

### 9.4 CLI Evolution

The CLI implementation may evolve independently from the package architecture.

Its commands, configuration format, and theme-management workflows should be documented according to their actual implementation.

Future CLI improvements must preserve the package boundaries established by the modular distribution model.

---

## 10. Build and Package Quality

### 10.1 Independent Builds

The repository must support building and packaging the base package and individual module packages independently.

Each package owns its build configuration and output.

The build system should:

- Use Vite Library Mode where appropriate.
- Generate ESM output.
- Generate TypeScript declaration files for TypeScript packages.
- Externalize React and React DOM as peer dependencies for packages that use them.
- Preserve module package boundaries.
- Distribute component styles with their respective packages.
- Distribute Foundations styles through the base package.
- Preserve the Tailwind bridge as a standalone stylesheet.
- Include only the files required by each package.
- Configure package exports for public JavaScript, types, and CSS entry points.
- Avoid bundling unnecessary development dependencies.

The base package and module packages must have independent package manifests and build outputs.

### 10.2 Package Exports

Each package must explicitly declare its public entry points through the `exports` field in `package.json`.

Only supported public APIs should be exposed.

Internal implementation files should not become public APIs accidentally.

Packages should provide appropriate TypeScript declarations for their public JavaScript entry points.

### 10.3 Tree-Shaking

Individual module packages should support JavaScript tree-shaking through:

- ESM output.
- Named exports.
- Appropriate `sideEffects` configuration.
- Avoidance of unnecessary runtime dependencies.

CSS side effects must be declared correctly so that bundlers do not remove required component styles.

CSS distribution is also available through standalone stylesheet exports.

Tree-shaking and package boundaries should be validated in real consuming applications.

### 10.4 Package Metadata

Initial package decisions:

**Base package**

- Package name: `dc-ui`.
- Module format: ESM.
- License: MIT.
- Package manager: pnpm.
- Distribution registry: npm.

**Module packages**

- Naming convention: `@dc-ui/{module}`.
- Module format: ESM.
- License: MIT.
- Distribution registry: npm.
- Base package compatibility declared through package dependencies.

React and React DOM remain peer dependencies of packages that directly use them.

All packages should follow the same compatibility policy while remaining independently installable.

Packages should remain private or unpublished during development until they are ready for distribution.

Before publication, package metadata, exports, build artifacts, dependencies, and licensing must be reviewed.

---

## 11. Testing and Quality

### 11.1 Testing Stack

- Vitest.
- React Testing Library.
- JSDOM.
- axe-core.

### 11.2 Testing Strategy

Testing should cover:

- Component rendering.
- Component interactions.
- Primitive behavior.
- Behavior logic.
- Composition functionality.
- Controlled and uncontrolled state.
- Customization mechanisms.
- Accessibility requirements.
- Public API contracts.
- Package builds.
- Package installation in consuming applications.
- CSS distribution and loading behavior.

Complex behaviors should be tested independently from their visual implementations whenever possible.

### 11.3 Consumer Validation

A package build passing does not guarantee that the package works correctly in a consuming application.

Before publication, packages should be validated through real installation scenarios.

Validation should include:

- Installing the base package independently.
- Installing a module package without manually installing its base dependency.
- Resolving React peer dependencies.
- Importing public JavaScript entry points.
- Importing public CSS entry points.
- Verifying automatic component stylesheet inclusion.
- Verifying Foundations and optional font loading.
- Verifying TypeScript declarations.
- Verifying supported React versions.

### 11.4 Quality Standards

The toolkit should prioritize:

- TypeScript strict mode.
- Accessible interaction patterns.
- Keyboard navigation.
- Predictable component behavior.
- Consistent APIs.
- Reliable production builds.
- Compatibility with supported React versions.
- Explicit package boundaries.
- Maintainable implementation.

---

## 12. Documentation and Development Experience

### 12.1 README

The repository README should provide:

- Project introduction.
- Installation instructions.
- Package overview.
- Quick start.
- Links to relevant documentation.

### 12.2 PROJECT.md

This document defines:

- Product vision.
- Architectural principles.
- Technical decisions.
- Package distribution model.
- Design system principles.
- Development strategy.
- Roadmap.

It is the central reference for project-wide decisions.

### 12.3 Architecture Documentation

Architecture decisions that require more detailed technical reasoning should be documented separately.

Examples include:

- Package dependency architecture.
- Build and distribution strategy.
- Component package structure.
- Styling architecture.
- Theme architecture.
- Public API design.

Architecture documentation should complement this document rather than repeat the entire project specification.

### 12.4 Storybook

Storybook is intended to be the primary environment for isolated development and interactive documentation.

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

Storybook should cover more than basic visual components. Behaviors and compositions should also have dedicated demonstrations.

### 12.5 Future Documentation Website

A dedicated documentation website may be introduced later.

Fumadocs is a potential option.

Its responsibilities could include:

- Installation guides.
- Getting started.
- Architecture documentation.
- Theming guides.
- API references.
- Usage examples.
- Design system documentation.
- Advanced behavior and composition guides.

Storybook remains the primary component development and interactive preview environment.

---

## 13. Continuous Integration and Development Workflow

### 13.1 CI

GitHub Actions should validate changes automatically.

The CI workflow should include:

- Dependency installation using pnpm.
- TypeScript type checking.
- Automated tests.
- Package build validation.

The workflow should run on relevant pushes and pull requests targeting `main`.

### 13.2 Branch Strategy

Use a lightweight GitHub Flow strategy.

- `main`: stable integration branch.
- `feature/*`: new functionality.
- `fix/*`: bug fixes.
- `chore/*`: maintenance and configuration.
- `docs/*`: documentation changes.
- `refactor/*`: architectural or internal restructuring.

Changes should be integrated through Pull Requests.

### 13.3 Versioning and Releases

All published packages should follow semantic versioning.

The release strategy must account for the independently versioned base package and module packages.

Version changes follow these rules:

- **Major:** Introduces breaking changes to the package's public API or compatibility contract.
- **Minor:** Adds backward-compatible functionality.
- **Patch:** Includes backward-compatible fixes and improvements.

The `dc-ui` base package and each `@dc-ui/*` module maintain their own versions.

Module packages must declare compatible `dc-ui` base package versions through their dependencies.

Different major versions may coexist in the same consuming application when their dependency requirements are incompatible.

Installing or updating one module must not automatically update unrelated modules.

Consumers control package upgrades through their package manager.

The milestone roadmap represents development stages and does not necessarily correspond exactly to published npm package versions.

---

## 14. Roadmap

### v0.1 — Modular Package Architecture

Establish the technical and architectural foundation of the project.

Scope:

- Project infrastructure.
- React and TypeScript configuration.
- Vite build environment.
- pnpm workspace configuration.
- Monorepo and package architecture.
- Base package structure.
- Independent module package structure.
- Package exports and dependency management.
- CSS distribution.
- Foundations stylesheet distribution.
- Optional font distribution.
- Tailwind token integration.
- Testing environment.
- CI workflow.

**Deliverable:** A functional monorepo with a base package and independently installable module packages, validated in a real consuming application.

### v0.2 — Design Foundations

Define and refine the shared design system.

Scope:

- Design token architecture.
- Primitive tokens.
- Semantic tokens.
- Component tokens.
- Typography and layout foundations.
- Theme presets.
- Light and dark appearance.
- Consumer customization mechanisms.
- Foundations stylesheet distribution.

**Deliverable:** A flexible design foundation distributed through the base package, with reusable tokens, theme presets, and a working customization system.

### v0.3 — Core Components

Develop the initial set of independently distributable interface modules.

Scope:

- Core visual components.
- Accessible primitives.
- Interactive components.
- Individual module packages.
- Consistent component APIs.
- Module dependency management.
- Accessibility.
- Styling and customization.
- Initial component tests.

**Deliverable:** A functional set of reusable UI modules that can be installed and integrated independently into React applications.

### v0.4 — Documentation

Establish the documentation and component development environment.

Scope:

- Storybook configuration.
- Component stories.
- Interactive examples.
- API documentation.
- Installation and usage guidelines.
- Package and dependency documentation.
- Theming documentation.
- Accessibility examples.

**Deliverable:** A comprehensive interactive documentation and development environment covering the base package and its modules.

### v1.0 — First Stable Release

Prepare the toolkit for its first stable distribution.

Scope:

- Review public APIs.
- Validate base and module package exports.
- Validate TypeScript declarations.
- Verify tree-shaking.
- Review dependencies and licensing.
- Validate production CSS distribution.
- Validate module dependency compatibility.
- Validate independent package installation and upgrades.
- Complete documentation.
- Validate compatibility with supported React versions.
- Prepare npm publication.

**Deliverable:** The first stable, documented, and publishable DC-UI release, with a modular package distribution system.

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
- Improved CLI configuration and customization workflows.
- Additional documentation tools.
- Additional component and behavior packages.

These capabilities should be prioritized according to real-world reuse opportunities and should not unnecessarily delay the first stable release.

---

## 15. Project Governance

### 15.1 Repository

The project is maintained in a public GitHub repository organized as a pnpm monorepo.

The repository should contain:

- Base package and module source code.
- Package manifests and workspace configuration.
- Documentation.
- Architecture decisions.
- Tests.
- Build configuration.
- CI workflows.
- License information.

### 15.2 Project Management

GitHub Projects is used to manage development activities.

The board tracks:

- Backlog.
- Prioritized.
- In Progress.
- Review.
- Done.

GitHub Issues represent individual tasks and deliverables, while milestones organize development into broader project stages.

### 15.3 Documentation Responsibilities

Keep project documentation separated by purpose:

- `README.md`: Public project introduction, installation, overview, and quick start.
- `PROJECT.md`: Product vision, architecture, technical decisions, principles, and roadmap.
- Architecture documentation: Detailed technical decisions and their rationale.
- Storybook: Interactive component and solution documentation.
- GitHub Issues: Individual development tasks and acceptance criteria.

---

## 16. Guiding Principle

DC-UI should evolve through real development needs.

Every reusable solution should be designed to reduce duplicated work, improve consistency, and provide a reliable foundation for future applications.

The toolkit should own generic interface functionality while allowing each consuming application to retain control over its business logic, content, and visual identity.

The implementation should remain centrally maintained, independently distributable, and predictable to consume.

**Build once, reuse across projects, and improve continuously.**

# DC-UI — Design Code

> A customizable React UI toolkit built around reusable components, behaviors, and interface compositions.

## 1. Project Overview

**Project:** DC-UI (Design Code)  
**Package:** `dc-ui`  
**Type:** React UI Toolkit  
**Primary Language:** TypeScript  
**License:** MIT  
**Package Registry:** npm  
**Repository:** GitHub

### 1.1 Vision

DC-UI is a reusable React UI toolkit designed to centralize generic interface solutions, allowing developers to build consistent, customizable, and extensible applications without repeatedly implementing the same functionality across different projects.

The project goes beyond a traditional component library by providing not only visual components, but also reusable behaviors and more complete interface compositions.

Its development is driven by real-world problems encountered across different applications. Whenever a generic and reusable solution can be extracted from a project, it can be developed, refined, and incorporated into DC-UI for future use.

### 1.2 Purpose

The main purpose of DC-UI is to create a centralized collection of reusable interface solutions that can evolve independently and be consumed by multiple React applications.

Instead of rebuilding common interface functionality in every project, developers can rely on DC-UI as a shared foundation.

The consuming application should be able to adopt these solutions while retaining control over its own visual identity, content, business logic, and application-specific behavior.

### 1.3 Core Principles

- **Generic by Default:** Solutions should not depend on specific business domains or application requirements.
- **Composable:** Smaller components and behaviors should be combinable into more complex solutions.
- **Customizable:** Consumers should be able to customize visual properties, themes, and presentation.
- **Extensible:** Consumers should be able to provide custom content, elements, and additional functionality.
- **Reusable:** Solutions should be designed to work across different applications and contexts.
- **Consistent:** Public APIs, naming conventions, and implementation patterns should remain coherent throughout the toolkit.
- **Maintainable:** Internal implementation details should remain encapsulated, allowing solutions to evolve without unnecessarily breaking consumer applications.

---

## 2. Core Capabilities

DC-UI is organized around four main areas.

### 2.1 Foundations

The foundational layer provides the design system and visual infrastructure used throughout the toolkit.

Responsibilities:

- Design tokens.
- Primitive and semantic color systems.
- Typography.
- Spacing and sizing scales.
- Border radius.
- Shadows and elevation.
- Icon foundations.
- Theme presets.
- Light and dark appearances.
- CSS Variables and customization mechanisms.

Foundations should provide consistent defaults while allowing consuming applications to define their own visual identity.

### 2.2 Components

Components are reusable visual interface elements that provide standardized presentation and interaction.

Examples:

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

Components should have consistent APIs, support customization, and remain independent of application-specific business logic.

### 2.3 Behaviors

Behaviors provide reusable interaction logic and functionality that can be applied to different interface implementations.

They are not necessarily visual components. A behavior may expose hooks, utilities, state management, or headless interaction mechanisms.

Examples:

- Drag and Drop.
- Sortable Lists.
- Multi-selection.
- Resizable Panels.
- Keyboard Navigation.
- Virtualization.
- Infinite Scroll.
- Undo and Redo.

Behaviors should be reusable independently or combined with components and compositions.

### 2.4 Compositions

Compositions combine components and behaviors into more complete interface solutions.

They provide reusable structures for common interface requirements while allowing consumers to customize their content and presentation.

Examples:

- Timeline.
- Kanban Board.
- Data Table.
- Tree View.
- File Explorer.
- Workflow Builder.

Compositions should provide generic functionality without assuming the business meaning of the information they display.

For example, a Timeline should handle event organization, ordering, indicators, and presentation structure without knowing whether its events represent orders, deliveries, medical records, or project activities.

---

## 3. Technology Stack

### 3.1 Core Technologies

| Technology            | Responsibility                                        |
| --------------------- | ----------------------------------------------------- |
| React                 | UI rendering and component model                      |
| TypeScript            | Static typing and public API contracts                |
| Vite                  | Development environment and production build          |
| Tailwind CSS v4       | Internal styling infrastructure                       |
| CSS Variables         | Public design token and theming interface             |
| Base UI               | Internal headless primitives and complex interactions |
| pnpm                  | Package management                                    |
| Vitest                | Testing environment                                   |
| React Testing Library | Component testing                                     |
| Storybook             | Component development and documentation               |
| GitHub Actions        | Continuous integration                                |
| npm                   | Package distribution                                  |

### 3.2 React Compatibility

React and React DOM should be configured as peer dependencies.

Initial compatibility target:

- React 18.
- React 19.

Both packages should also be available as development dependencies for local development and testing.

The toolkit should remain framework-independent at the application level, targeting React rather than being coupled to Next.js or another specific React framework.

### 3.3 Base UI

Base UI will be used internally for headless primitives and complex interaction requirements.

It may provide foundations for components such as:

- Dialog.
- Select.
- Popover.
- Combobox.
- Tooltip.
- Accordion.

Not every component needs to rely on Base UI. Simple visual components can be implemented directly.

Base UI should remain an implementation detail. Its types and internal APIs should not leak unnecessarily into the public DC-UI API.

The toolkit should preserve the flexibility to replace internal dependencies without forcing consumers to change their application code.

### 3.4 Styling Infrastructure

Tailwind CSS v4 will be used internally.

Consuming applications should not be required to install or configure Tailwind CSS to use DC-UI.

The production build should distribute compiled CSS, exposed through a public stylesheet entry point:

```tsx
import "dc-ui/styles.css";
```

CSS Variables will serve as the public customization interface.

---

## 4. Architecture

### 4.1 Architectural Organization

The source code should be organized by responsibility, separating visual components, interaction logic, and higher-level compositions.

Proposed structure:

```text
dc-ui/
├── src/
│   ├── foundations/
│   │   ├── tokens/
│   │   │   ├── primitive/
│   │   │   ├── semantic/
│   │   │   └── component/
│   │   ├── typography/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── button/
│   │   ├── card/
│   │   ├── dialog/
│   │   └── input/
│   │
│   ├── behaviors/
│   │   ├── drag-and-drop/
│   │   ├── sortable/
│   │   ├── selection/
│   │   └── resizable/
│   │
│   ├── compositions/
│   │   ├── timeline/
│   │   ├── kanban/
│   │   ├── data-table/
│   │   └── tree-view/
│   │
│   ├── themes/
│   ├── hooks/
│   ├── utils/
│   ├── primitives/
│   ├── styles/
│   └── index.ts
│
├── .storybook/
├── tests/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

This structure represents the intended architectural direction. Directories should be introduced as their corresponding functionality is implemented.

### 4.2 Component Architecture

Each component should have its own directory containing its implementation, types, and public entry point.

Example:

```text
components/
└── button/
    ├── button.tsx
    ├── button.types.ts
    └── index.ts
```

The same organizational principle should be applied to behaviors and compositions where appropriate.

### 4.3 Separation of Responsibilities

The architecture should maintain clear boundaries:

- Foundations provide design and styling infrastructure.
- Components provide reusable visual elements.
- Behaviors provide reusable interaction logic.
- Compositions combine these capabilities into complete interface solutions.
- Hooks and utilities provide shared internal functionality.

Avoid unnecessary dependencies between public modules.

Shared internal functionality should live in appropriate internal layers rather than forcing unrelated public modules to depend on each other.

### 4.4 Generic Implementations

Solutions should be independent of application-specific business logic.

For example, a Timeline should receive generic event data and allow the consumer to define how each event is rendered.

A Kanban Board should provide column organization, card positioning, and movement mechanisms without assuming what the cards represent.

Application-specific data structures, validation rules, and business processes should remain in the consuming application.

### 4.5 Composability and Extensibility

Public APIs should provide mechanisms for consumers to extend and customize solutions.

Depending on the solution, these mechanisms may include:

- Compound components.
- Render props.
- Children and composition patterns.
- Custom content slots.
- Custom rendering functions.
- Event callbacks.
- Controlled and uncontrolled state.
- Custom styling and CSS Variables.

The appropriate API should be chosen according to each solution rather than forcing every component into the same abstraction.

---

## 5. Package Architecture and Distribution

### 5.1 Import Strategies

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

Consumers should be able to choose their preferred import style without introducing duplicated source code or separate implementations.

The same principle should eventually apply to behaviors and compositions.

### 5.2 Build Configuration

The production build should:

- Use Vite Library Mode.
- Generate ESM output.
- Support multiple entry points.
- Preserve module boundaries where needed for tree-shaking.
- Generate TypeScript declaration files.
- Externalize React and React DOM.
- Expose the compiled stylesheet.
- Configure package exports for public entry points.
- Avoid bundling unnecessary development dependencies.

CommonJS is not an initial requirement and can be evaluated later based on consumer needs.

### 5.3 Tree-Shaking

The package should support tree-shaking through:

- ESM output.
- Named exports.
- Modular entry points.
- Avoidance of unnecessary side effects.
- Appropriate `sideEffects` configuration.
- Preservation of required CSS imports.

Tree-shaking behavior should be validated in a real consuming application.

### 5.4 Package Configuration

Initial package decisions:

- Package name: `dc-ui`.
- Module format: ESM.
- License: MIT.
- Package manager: pnpm.
- Distribution registry: npm.
- React and React DOM: peer dependencies.
- Initial package visibility: private during development.

The package should remain private until it is ready for distribution.

Before the first npm publication, package metadata, exports, build artifacts, dependencies, and licensing must be reviewed.

### 5.5 Styling Distribution

DC-UI supports two styling integration modes:

**Standalone**

- Consumers import `dc-ui/styles.css`.
- Provides the library's compiled styles without requiring Tailwind CSS.
- Includes design tokens, base styles and component styles.

**Tailwind CSS Integration**

- Consumers import `dc-ui/tailwind.css` into their Tailwind CSS v4 stylesheet.
- Exposes DC-UI semantic design tokens as Tailwind theme utilities.
- Allows consumers to use DC-UI tokens alongside their own Tailwind utilities.
- Does not require consumers to use DC-UI components.

Both modes share the same design token definitions and component implementation.
Tailwind CSS is never a mandatory dependency for consumers.

---

## 6. Design System and Theming

### 6.1 Token Architecture

The design system should use three token layers.

**Primitive Tokens**

Raw visual values without semantic meaning.

Examples:

- Color values.
- Spacing values.
- Font sizes.
- Border radius.
- Shadows.
- Border widths.

**Semantic Tokens**

Tokens that represent the purpose or role of a visual value.

Examples:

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

**Component Tokens**

Tokens that define visual properties specific to individual components.

Examples:

- Button height.
- Button radius.
- Button background.
- Card padding.
- Input border color.

Components should consume semantic and component tokens rather than hardcoding primitive values.

### 6.2 CSS Variables

CSS Variables should be the public interface for design customization.

Consumers should be able to:

- Override existing token values.
- Define custom semantic colors.
- Customize component-specific properties.
- Extend the design system with additional variables.
- Create custom themes without modifying DC-UI source code.

The default stylesheet should provide usable values without requiring additional consumer configuration.

### 6.3 Theme and Appearance Separation

Theme identity and appearance mode must be independent concepts.

**Theme** defines the visual identity and design characteristics:

- Default.
- Minimal.
- Soft.
- Modern.

**Appearance** defines how the interface is displayed:

- Light.
- Dark.
- System.

The `system` appearance automatically follows the operating system or browser preference through the `prefers-color-scheme` media feature.

The appearance system must support the following behavior:

- **Light:** explicitly applies the light appearance, regardless of system preferences.
- **Dark:** explicitly applies the dark appearance, regardless of system preferences.
- **System:** automatically resolves to light or dark based on the current system preference.
- When using `system`, the resolved appearance must react to changes in the system preference without requiring a page reload.
- Explicit `light` or `dark` settings must always take precedence over system preferences.

The configured appearance and its resolved value are separate concepts:

- `appearance`: the configured mode (`light`, `dark`, or `system`).
- `resolvedAppearance`: the effective mode currently applied (`light` or `dark`).

This distinction allows consuming applications to expose a system-following option while still knowing which appearance is currently active.

Example:

```tsx
<div data-ui-theme="soft" data-ui-appearance="dark">
  <Application />
</div>
```

When the configured appearance is `system`, the implementation must expose the resolved appearance through the appropriate mechanism.

The theme and appearance system must allow consumers to:

- Select a theme independently of the appearance mode.
- Choose between explicit light/dark modes or automatic system detection.
- Override system preferences through an explicit appearance setting.
- React to system preference changes when using `system`.
- Customize theme tokens and appearance-specific CSS variables without modifying the original presets.
- Define custom themes and scoped overrides.

This separation avoids duplicating theme definitions for each appearance and allows any theme to support light, dark, and system-driven modes.

### 6.4 Theme Customization

Theme presets should serve as starting points rather than restrictive visual configurations.

Consumers should be able to select a preset and override individual values.

For example:

```css
[data-ui-appearance="light"] {
  --ui-color-primary: #7c3aed;
}

[data-ui-appearance="dark"] {
  --ui-color-primary: #a78bfa;
}
```

Unmodified tokens should retain their default or preset values.

Consumers should also be able to define entirely custom themes.

### 6.5 Customization and CSS Cascade

The theming architecture must define a predictable precedence strategy between:

1. Primitive defaults.
2. Semantic token definitions.
3. Component token definitions.
4. Theme presets.
5. Appearance-specific values.
6. Consumer overrides.

CSS cascade, specificity, and stylesheet loading order must be considered to ensure that consumer customizations work reliably.

### 6.6 Theme Application

A theme application mechanism may be provided through a ThemeProvider or equivalent API.

Theme application should support:

- Theme selection.
- Appearance selection.
- Runtime switching.
- Custom theme definitions where appropriate.
- CSS Variable inheritance.
- Portal-based components.

Portals must preserve access to the active theme and its CSS Variables.

### 6.7 Future Theme Builder

A visual Theme Builder may be introduced in the documentation environment.

Potential capabilities:

- Select theme presets.
- Switch between light and dark appearances.
- Customize colors.
- Customize typography.
- Adjust border radius.
- Adjust shadows.
- Preview components.
- Export custom CSS Variables.

This is a future capability, not a requirement for the initial release.

### 6.8 Tailwind CSS v4 Integration

Semantic design tokens must be exposed through a dedicated CSS entry point
using Tailwind CSS v4's `@theme` directive.

The integration must:

- Map semantic CSS variables to Tailwind theme variables.
- Support runtime theme and appearance changes.
- Avoid duplicating Tailwind Preflight and base styles.
- Preserve the same token values used by standalone components.
- Avoid requiring custom Tailwind plugins or configuration files.

---

## 7. Component and Solution Development

### 7.1 Development Philosophy

Solutions should be developed from reusable requirements rather than from the needs of a single application.

A feature extracted from an existing project should be evaluated and generalized before becoming part of DC-UI.

The objective is not to abstract every implementation, but to identify recurring problems that justify a reusable solution.

### 7.2 Reusability Criteria

Before incorporating a new solution, consider:

- Can it work across different applications?
- Is it independent of specific business rules?
- Does it have a clear and understandable public API?
- Can consumers customize its presentation?
- Can consumers extend its content or behavior?
- Is its complexity justified by its reuse potential?
- Can it be maintained independently?

Solutions that are too specific to an application should remain in that application.

### 7.3 Component Customization

Components should allow consumers to customize their appearance without requiring changes to internal implementation.

Possible mechanisms include:

- Design tokens.
- CSS Variables.
- Class name customization.
- Variants and sizes.
- Slots.
- Custom children.
- Render props.

### 7.4 Composition Customization

Compositions should provide generic functionality while allowing consumers to control their content and presentation.

For example, a Timeline may provide:

- Event organization.
- Event ordering.
- Connection lines.
- Indicators.
- Orientation.
- Event states.
- Custom content rendering.

The consuming application should control what each event represents and how its content is displayed.

### 7.5 Behavior Reuse

Behaviors should be designed to work independently whenever possible.

For example, drag and drop should not be restricted to the Kanban composition. The same behavior may be reused in sortable lists, file explorers, and other interfaces.

---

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

Complex behaviors should be tested independently from their visual implementations whenever possible.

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

Storybook will be the primary environment for isolated development and interactive documentation.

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

Storybook remains the primary component development and interactive preview environment.

---

## 10. Continuous Integration and Development Workflow

### 10.1 CI

GitHub Actions should validate changes automatically.

The CI workflow should include:

- Dependency installation using pnpm.
- TypeScript type checking.
- Automated tests.
- Production build validation.

The workflow should run on relevant pushes and pull requests targeting `main`.

### 10.2 Branch Strategy

Use a lightweight GitHub Flow strategy.

- `main`: stable integration branch.
- `feature/*`: new functionality.
- `fix/*`: bug fixes.
- `chore/*`: maintenance and configuration.
- `docs/*`: documentation changes.

Changes should be integrated through Pull Requests once the initial project setup is complete.

### 10.3 Versioning and Releases

Use semantic versioning for published package releases.

- Major: breaking API changes.
- Minor: backward-compatible functionality.
- Patch: backward-compatible fixes.

The milestone roadmap represents development stages and does not necessarily need to correspond exactly to published npm versions.

---

## 11. Roadmap

### v0.1 — Project Foundation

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

**Deliverable:** A functional and properly configured React toolkit project, ready for development.

### v0.2 — Design Foundations

Define the design system foundations.

Scope:

- Design token architecture.
- Primitive tokens.
- Semantic tokens.
- Typography and layout foundations.
- Theme presets.
- Light and dark appearance.
- Consumer customization mechanisms.

**Deliverable:** A flexible design foundation with reusable tokens, theme presets, and a working customization system.

### v0.3 — Core Components

Develop the initial reusable interface components.

Scope:

- Core visual components.
- Interactive components.
- Consistent component APIs.
- Accessibility.
- Styling and customization.
- Initial component tests.

**Deliverable:** A functional set of reusable UI components ready for integration into React applications.

### v0.4 — Documentation

Establish the documentation and component development environment.

Scope:

- Storybook configuration.
- Component stories.
- Interactive examples.
- API documentation.
- Usage guidelines.
- Theming documentation.
- Accessibility examples.

**Deliverable:** A comprehensive interactive documentation and development environment.

### v1.0 — First Release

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

**Deliverable:** The first stable, documented, and publishable DC-UI release.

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
- Additional documentation tools.

These capabilities should be prioritized according to real-world reuse opportunities and should not unnecessarily delay the first stable release.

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

GitHub Issues represent individual tasks and deliverables, while milestones organize development into broader project stages.

### 12.3 Documentation Responsibilities

Keep project documentation separated by purpose:

- `README.md`: Public project introduction, installation, overview, and quick start.
- `PROJECT.md`: Product vision, architecture, technical decisions, principles, and roadmap.
- Storybook: Interactive component and solution documentation.
- GitHub Issues: Individual development tasks and acceptance criteria.

---

## 13. Guiding Principle

DC-UI should evolve through real development needs.

Every reusable solution should be designed to reduce duplicated work, improve consistency, and provide a reliable foundation for future applications.

The toolkit should own generic interface functionality while allowing each consuming application to retain control over its business logic, content, and visual identity.

**Build once, reuse across projects, and improve continuously.**

# DC-UI

### Design Code — Where design becomes code.

A customizable React UI and Design System toolkit built around reusable foundations, components, behaviors, and interface compositions.

DC-UI provides the tools to build consistent interfaces faster, whether by adopting its ready-to-use components and default design system or by using its foundations to create and maintain a fully customized Design System.

## Overview

DC-UI is a software engineering project focused on developing reusable interface solutions that can be shared across different React applications.

It aims to reduce the effort required to build and maintain consistent user interfaces by bringing together design foundations, reusable UI components, interaction patterns, and higher-level interface solutions.

DC-UI supports different levels of adoption:

- **Ready-to-use UI toolkit** — Adopt the default themes, appearances, and components to start building interfaces with minimal setup.
- **Design System foundation** — Use DC-UI as the underlying toolkit to build and maintain a custom Design System, with your own tokens, themes, components, and visual identity.
- **Hybrid adoption** — Combine ready-to-use DC-UI components with custom implementations tailored to your product or organization.

The goal is to provide flexibility without sacrificing consistency, maintainability, or developer experience.

## Core Principles

- **Generic by default** — Solutions should be independent of specific application domains and business rules.
- **Composable** — Small building blocks should work together to create more complex interfaces.
- **Customizable** — Consumers should be able to adapt appearance, behavior, and content to their needs.
- **Extensible** — APIs should support new use cases without requiring changes to the underlying implementation.
- **Consistent** — Shared foundations should establish predictable design and interaction patterns.
- **Progressive adoption** — Consumers should be able to start with ready-to-use solutions and customize or replace them as their needs evolve.
- **Maintainable** — Architecture and implementation should support long-term evolution.

## Core Capabilities

DC-UI is organized around five main areas:

| Area         | Responsibility                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------- |
| Foundations  | Shared design tokens, themes, appearances, typography, icons, and visual foundations.           |
| Primitives   | Basic visual building blocks such as buttons, separators, spinners, and skeletons.              |
| Components   | Interactive UI elements such as inputs, dialogs, selects, and tooltips.                         |
| Behaviors    | Reusable interaction logic such as sorting, selection, drag and drop, and keyboard navigation.  |
| Compositions | Higher-level interface solutions such as timelines, data tables, Kanban boards, and tree views. |

These areas describe the toolkit's conceptual organization. Independently distributable modules are published as individual npm packages, while shared Foundations are provided by the base package.

## Package Architecture

DC-UI follows a modular package distribution model.

The distribution consists of a base package and independently installable module packages:

| Package    | Responsibility                                                                                           |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| `dc-ui`    | Shared Foundations, design tokens, themes, typography, styling infrastructure, and common functionality. |
| `@dc-ui/*` | Independently installable modules, including components and other reusable interface solutions.          |

Consumers install only the modules required by their applications. Required shared dependencies are declared by each module and resolved by the package manager.

For example, installing a Button module:

```bash
pnpm add @dc-ui/button
```

Installing multiple modules:

```bash
pnpm add @dc-ui/button @dc-ui/accordion
```

Each module maintains its own version and declares its compatibility requirements with the base package.

This approach allows applications to adopt DC-UI incrementally without requiring the installation of the entire component collection.

## Styling Architecture

DC-UI uses native CSS and CSS Custom Properties as its primary styling infrastructure.

Its component styles are distributed as prebuilt CSS, allowing applications to use the default DC-UI presentation without installing or configuring Tailwind CSS.

The styling architecture provides:

- **Standalone stylesheets** — Prebuilt styles for Foundations and individual modules.
- **Modular stylesheets** — Separate entry points for shared Foundations and specific modules.
- **Tailwind CSS v4 integration** — An optional bridge that exposes DC-UI design tokens as Tailwind utilities.
- **Optional fonts** — Bundled font families that can be loaded independently.
- **Theme customization** — CSS Custom Properties and theme presets that allow consumers to adapt the visual identity.

Component JavaScript entry points automatically include their associated CSS, ensuring that component styles are loaded when imported. Standalone CSS exports are also available for applications that need direct control over stylesheet loading.

Foundations styles are provided by the `dc-ui` base package, while component styles are distributed alongside their respective modules.

## Technology Stack

- React
- TypeScript
- Base UI (internal headless primitives and interaction logic)
- Native CSS and CSS Custom Properties
- Tailwind CSS v4 (optional consumer integration)
- Vite
- pnpm Workspaces
- Vitest
- React Testing Library
- Storybook

## Project Status

_DC-UI is currently under active development._

The project is evolving through its foundational architecture, modular package distribution, design system, and initial component implementations.

The packages are not yet ready for stable production use or public distribution.

## Development

### Requirements

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/DanielCaumo/dc-ui.git
cd dc-ui
```

Install workspace dependencies:

```bash
pnpm install
```

### Available Scripts

| Command                             | Description                             |
| ----------------------------------- | --------------------------------------- |
| `pnpm --filter dc-ui build`         | Builds the core package.                |
| `pnpm --filter @dc-ui/button build` | Builds the Button package.              |
| `pnpm typecheck`                    | Runs TypeScript type checking.          |
| `pnpm lint`                         | Runs static code analysis.              |
| `pnpm test`                         | Runs the automated test suite.          |
| `pnpm check`                        | Runs linting, type checking, and tests. |

## Project Documentation

For architectural decisions, technical guidelines, project structure, and development roadmap, see [PROJECT.md](./PROJECT.md).

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

---

**DC-UI — Design Code**

_Where design becomes code._

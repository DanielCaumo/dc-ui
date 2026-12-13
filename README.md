# DC-UI

### Design Code — Where design becomes code.

A customizable React UI toolkit built around reusable components, behaviors, and interface compositions.

DC-UI aims to provide a consistent foundation for building interfaces by bringing together design foundations, reusable UI components, interaction patterns, and higher-level interface solutions.

## Overview

DC-UI is a personal software engineering project focused on developing reusable interface solutions that can be shared across different React applications.

Instead of rebuilding common interface elements and interaction patterns for every project, DC-UI provides a centralized toolkit designed to evolve through practical use.

The goal is to combine flexibility, consistency, and maintainability without imposing application-specific business logic or design decisions.

## Core Principles

- **Generic by default** — Solutions should be independent of specific application domains and business rules.
- **Composable** — Small building blocks should work together to create more complex interfaces.
- **Customizable** — Consumers should be able to adapt appearance, behavior, and content.
- **Extensible** — APIs should allow new use cases without requiring changes to the underlying implementation.
- **Consistent** — Shared foundations should establish predictable design and interaction patterns.
- **Maintainable** — Architecture and implementation should support long-term evolution.

## Core Capabilities

DC-UI is organized around four main areas:

| Area         | Responsibility                                                                      |
| ------------ | ----------------------------------------------------------------------------------- |
| Foundations  | Design tokens, typography, icons, and visual foundations.                           |
| Components   | Reusable UI elements such as buttons, inputs, dialogs, and tooltips.                |
| Behaviors    | Reusable interaction logic such as sorting, selection, and drag and drop.           |
| Compositions | Higher-level interface solutions such as timelines, data tables, and Kanban boards. |

## Technology Stack

- React
- TypeScript
- Base UI
- Tailwind CSS v4
- Vite
- pnpm
- Vitest
- React Testing Library
- Storybook

## Project Status

<em>DC-UI is currently under active development.</em>

The initial development focuses on establishing the project infrastructure, package architecture, design foundations, and core components.

The toolkit is not yet ready for production use or public distribution.

## Development

### Requirements

- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/dc-ui.git
cd dc-ui
```

Install dependencies:

```bash
pnpm install
```

### Available Scripts

| Command          | Description                              |
| ---------------- | ---------------------------------------- |
| `pnpm dev`       | Starts the Vite development environment. |
| `pnpm build`     | Builds the library.                      |
| `pnpm typecheck` | Runs TypeScript type checking.           |

## Project Documentation

For architectural decisions, technical guidelines, project structure, and development roadmap, see [PROJECT.md](./PROJECT.md).

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

---

**DC-UI — Design Code**

_Where design becomes code._

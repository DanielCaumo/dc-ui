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

Consumers install the core package and only the modules required by their applications.

Each component package declares `dc-ui` as a dependency, so the package manager resolves the required core package automatically. Installing the core explicitly first is recommended because it makes the setup process and CLI availability clear.

For example, installing the core and Button module:

```bash
pnpm add dc-ui
pnpm add @dc-ui/button
```

Additional modules can be installed individually or together as they become available:

```bash
pnpm add @dc-ui/button
```

Each module maintains its own version and declares its compatibility requirements with the base package.

This approach allows applications to adopt DC-UI incrementally without requiring the installation of the entire component collection.

## Consumer Setup

This section describes how to install and configure DC-UI in an existing React application.

### Requirements

- Node.js
- pnpm
- React 18 or React 19
- React DOM 18 or React DOM 19

### 1. Install DC-UI

Install the core package:

```bash
pnpm add dc-ui
```

Install the required component packages:

```bash
pnpm add @dc-ui/button
```

Component packages declare the core package as a dependency. The package manager resolves it automatically if it is not already installed.

### 2. Initialize DC-UI

Run the initialization command from the consumer project root:

```bash
pnpm exec dc-ui init
```

The CLI creates the following files:

```text
dc-ui.json
src/
└── styles/
    ├── dc-ui.css
    ├── dc-ui-tokens.css
    └── dc-ui-themes/
        ├── index.css
        └── dc.css
```

These files belong to the consumer application and provide its customization entry points.

The CLI does not copy DC-UI implementation files into the application. Library components, foundations, and official themes remain installed in `node_modules`.

Initialization does not overwrite existing files. If a target file already exists, the CLI skips it.

### 3. Import the central stylesheet

The generated `src/styles/dc-ui.css` file centralizes DC-UI styles and consumer customizations.

It imports:

- Shared Foundations.
- Optional default fonts.
- Consumer token overrides.
- Registered official and custom themes.

Import the central stylesheet once from the application's main CSS entry point:

```css
/* src/index.css */
@import "./styles/dc-ui.css";
```

The central stylesheet is the recommended integration point for the consumer application.

### 4. Use a component

Import components directly from their respective packages:

```tsx
import { Button } from "@dc-ui/button";

export function App() {
  return <Button variant="primary">Continue</Button>;
}
```

The component JavaScript entry point automatically imports its associated CSS. No additional component stylesheet import is required when using this entry point.

Components can also expose dedicated entry points for primitives, components, and standalone stylesheets.

For example, the Button package provides:

| Export                         | Purpose                          |
| ------------------------------ | -------------------------------- |
| `@dc-ui/button`                | Main component entry point.      |
| `@dc-ui/button/components`     | Component exports.               |
| `@dc-ui/button/primitives`     | Primitive exports.               |
| `@dc-ui/button/components.css` | Standalone component stylesheet. |

Use the standalone stylesheet export only when you need direct control over stylesheet loading. Avoid loading the same component styles twice.

### 5. Configure a theme

DC-UI provides a React integration through `dc-ui/react`.

The `ThemeProvider` applies `data-dc-theme` and `data-dc-appearance` attributes to its single child element. It does not create an additional DOM wrapper.

```tsx
import { ThemeProvider } from "dc-ui/react";

function App() {
  return (
    <ThemeProvider theme="ocean" appearance="light">
      <main>
        <h1>My application</h1>
      </main>
    </ThemeProvider>
  );
}
```

The child must be a single valid React element capable of receiving the two data attributes. Use a DOM element such as `main`, `div`, or `section`.

Supported appearance values:

- `light`
- `dark`

The theme name is a string. DC-UI includes the default `dc` theme and can register additional official or custom themes.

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

### Customizing design tokens

The initialization command creates:

```text
src/styles/dc-ui-tokens.css
```

Use this file to override global token values without modifying the package implementation.

For example:

```css
:root {
  --dc-color-primary: #687642;
  --dc-radius-md: 8px;
}
```

Only declare the tokens you want to customize. Other values continue using the DC-UI defaults.

Global overrides apply to tokens that are not explicitly redefined by the active theme. When a theme defines its own value for a token, customize that value in the corresponding theme stylesheet instead.

### Customizing the default theme

The default theme is `dc`.

Its consumer-specific stylesheet is:

```text
src/styles/dc-ui-themes/dc.css
```

Use the light and dark selectors to override theme-specific semantic tokens:

```css
[data-dc-theme="dc"][data-dc-appearance="light"] {
  --dc-color-primary: #687642;
}

[data-dc-theme="dc"][data-dc-appearance="dark"] {
  --dc-color-primary: #9eaa70;
}
```

This file is consumer-owned and is not overwritten by package updates.

### Adding an official theme

Use the CLI to register an official theme:

```bash
pnpm exec dc-ui theme add ocean
```

The command registers the theme stylesheet in `src/styles/dc-ui-themes/index.css` and updates `dc-ui.json`.

Official theme implementation files remain inside the installed `dc-ui` package. The CLI does not copy them into the consumer project.

### Creating a custom theme

Create a custom theme using:

```bash
pnpm exec dc-ui theme create corporate
```

The command:

1. Creates `src/styles/dc-ui-themes/corporate.css`.
2. Registers its import in `src/styles/dc-ui-themes/index.css`.
3. Updates the custom theme list in `dc-ui.json`.

The generated stylesheet includes separate selectors for light and dark appearances:

```css
[data-dc-theme="corporate"][data-dc-appearance="light"] {
  /* --dc-color-primary: #your-color; */
}

[data-dc-theme="corporate"][data-dc-appearance="dark"] {
  /* --dc-color-primary: #your-color; */
}
```

Customize the semantic tokens required by your visual identity.

The custom theme can then be activated through the `ThemeProvider`:

```tsx
<ThemeProvider theme="corporate" appearance="light">
  <main>
    <App />
  </main>
</ThemeProvider>
```

### Removing a theme

Remove a registered theme with:

```bash
pnpm exec dc-ui theme remove ocean
```

For an official theme, this unregisters its stylesheet import and updates `dc-ui.json`. The package implementation remains installed in `node_modules`.

For a custom theme, the CLI also deletes its CSS file. Custom theme removal requires interactive confirmation. To skip the confirmation:

```bash
pnpm exec dc-ui theme remove corporate --yes
```

The default `dc` theme is reserved and cannot be removed.

## CLI Reference

The DC-UI CLI is included in the `dc-ui` package.

Run commands from the consumer project root using `pnpm exec dc-ui`.

### Available commands

| Command                                     | Description                                                       |
| ------------------------------------------- | ----------------------------------------------------------------- |
| `pnpm exec dc-ui init`                      | Initialize DC-UI in the current project.                          |
| `pnpm exec dc-ui theme list`                | List default, registered, and available official themes.          |
| `pnpm exec dc-ui theme add <name>`          | Register an available official theme.                             |
| `pnpm exec dc-ui theme create <name>`       | Create and register a custom theme.                               |
| `pnpm exec dc-ui theme remove <name>`       | Unregister a theme. Custom themes are deleted after confirmation. |
| `pnpm exec dc-ui theme remove <name> --yes` | Remove a theme without interactive confirmation.                  |
| `pnpm exec dc-ui --help`                    | Display CLI usage information.                                    |
| `pnpm exec dc-ui --version`                 | Display the installed CLI version.                                |

Theme names must:

- Start with a lowercase letter.
- Contain only lowercase letters, numbers, and hyphens.
- Use hyphens to separate words when needed.

The name `dc` is reserved for the default theme.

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

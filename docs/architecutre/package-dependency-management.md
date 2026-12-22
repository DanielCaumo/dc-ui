# Architecture Decision: Package Dependency Management

**Status:** Accepted  
**Scope:** DC-UI Architecture

## 1. Context

DC-UI is distributed as a pnpm monorepo containing a shared foundation package and independently distributable component packages.

The previous architecture proposed a custom manifest system to describe internal dependencies and support dependency resolution through the CLI.

This introduced a parallel dependency management layer alongside the native package management capabilities already provided by npm-compatible package managers.

## 2. Decision

DC-UI uses native package dependency declarations as the source of truth for dependencies between distributable packages.

Each package declares its dependencies in its own `package.json`.

The package manager is responsible for:

- Resolving direct and transitive dependencies.
- Installing required packages.
- Managing package versions and compatibility.
- Reusing compatible dependencies.
- Maintaining the dependency graph.

The DC-UI CLI does not implement a separate dependency resolution or package installation system.

## 3. Package Responsibilities

### Shared foundation package

The `dc-ui` package provides shared infrastructure, including:

- Design tokens.
- Foundations CSS.
- Official themes.
- Shared styling infrastructure.
- Optional font assets and Tailwind integration.

### Component packages

Each component is distributed independently under the `@dc-ui` scope.

A component declares its dependency on `dc-ui` through `dependencies`.

External runtime requirements, such as React, are declared through the appropriate dependency fields.

Example:

```json
{
  "name": "@dc-ui/button",
  "version": "0.1.0",
  "dependencies": {
    "dc-ui": "^0.1.0"
  },
  "peerDependencies": {
    "react": "^18 || ^19"
  }
}
```

## 4. Installation

Consumers install components using their package manager.

Example:

```bash
pnpm add @dc-ui/button
```

The package manager automatically resolves and installs the dependencies declared by the component package.

No separate DC-UI dependency installation command is required.

## 5. CLI Responsibilities

The DC-UI CLI is responsible for project configuration and customization workflows.

Its responsibilities include:

- Initializing DC-UI configuration in consumer projects.
- Managing official theme imports.
- Creating and managing consumer-owned custom themes.
- Supporting token customization.

The CLI must not:

- Copy library implementation source into consumer projects.
- Resolve package dependencies independently.
- Install component dependencies through custom manifests.
- Maintain a parallel package installation registry.

## 6. Distribution

Each package is independently built and published.

The package manager resolves dependencies between packages, while the JavaScript module system and consumer bundler handle module imports and bundling.

Package exports define the public entry points available to consumers.

## 7. Previous Architecture

The previous decision proposed centralized dependency manifests and a custom CLI resolver.

That approach has been superseded by native package dependency declarations.

The old manifest infrastructure is no longer part of the active dependency management architecture.

## 8. Consequences

### Benefits

- Uses established package management standards.
- Eliminates duplicated dependency resolution logic.
- Simplifies the CLI.
- Keeps package dependencies explicit and independently maintainable.
- Supports independent package distribution and versioning.

### Trade-offs

- Package dependency declarations must remain accurate.
- Compatibility between package versions must be managed through versioning and release practices.
- Package manager behavior determines dependency installation and reuse.

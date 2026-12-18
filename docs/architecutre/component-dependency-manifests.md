# Architecture Decision: Component Dependency Manifests

**Status:** Accepted  
**Scope:** DC-UI Architecture  
**Decision:** Centralize component, behavior, and composition manifests in a dedicated `manifests/` directory.

## 1. Context

DC-UI needs a consistent way to describe dependencies between components, behaviors, foundations, and compositions.

As the library grows, components may depend on other components or shared resources. For example, Accordion may depend on Button, while Dialog may also depend on Button.

This dependency information should support future capabilities such as:

- Automatic dependency resolution.
- Component installation and removal.
- Dependency reuse across installed components.
- Dependency graph generation.
- Documentation automation.
- Compatibility and impact analysis.
- Integration with DC-UI Studio.

Keeping this information inside component implementation directories would mix implementation concerns with distribution and dependency management.

## 2. Decision

Dependency manifests will be stored in a dedicated `manifests/` directory, separate from the source code of components, behaviors, and compositions.

Each manifest describes the dependencies and distribution requirements of an individual module.

The implementation directories remain responsible for source code, styles, tests, and module exports.

## 3. Directory Structure

```text
src/
├── foundations/
├── primitives/
├── components/
│   ├── button/
│   │   ├── button.tsx
│   │   ├── button.css
│   │   ├── button.test.tsx
│   │   └── index.ts
│   ├── accordion/
│   └── dialog/
├── behaviors/
├── compositions/
└── ...

manifests/
├── components/
│   ├── button.json
│   ├── accordion.json
│   └── dialog.json
├── behaviors/
│   ├── focus-management.json
│   └── sortable.json
└── compositions/
    ├── kanban.json
    └── timeline.json
```

### Responsibilities

| Directory       | Responsibility                                                |
| --------------- | ------------------------------------------------------------- |
| `foundations/`  | Shared design foundations, tokens, themes, and fonts.         |
| `primitives/`   | Internal low-level implementation and behavior adapters.      |
| `components/`   | Public component implementations, styles, tests, and exports. |
| `behaviors/`    | Reusable interaction logic independent of presentation.       |
| `compositions/` | Higher-level interface compositions.                          |
| `manifests/`    | Dependency metadata and distribution information.             |

## 4. Manifest Structure

Each manifest represents one distributable module.

Example: `manifests/components/accordion.json`

```json
{
  "name": "accordion",
  "version": "0.1.0",
  "dependencies": {
    "components": ["button"],
    "behaviors": [],
    "foundations": ["tokens", "themes"]
  }
}
```

The `dependencies` object describes the internal DC-UI dependency graph.

The manifest format may evolve to include additional metadata:

| Field                  | Purpose                                                         |
| ---------------------- | --------------------------------------------------------------- |
| `name`                 | Module identifier.                                              |
| `version`              | Module version or compatibility reference.                      |
| `dependencies`         | Required internal DC-UI modules.                                |
| `files`                | Files required for distribution or installation.                |
| `peerDependencies`     | External dependencies expected from the consuming project.      |
| `optionalDependencies` | Optional resources or integrations.                             |
| `exports`              | Public module entry points.                                     |
| `platform`             | Target platform, when platform-specific manifests are required. |

These additional fields are potential extensions and are not required in the initial implementation.

## 5. Dependency Management

The manifests will serve as the source of truth for internal module relationships.

A future DC-UI CLI may interpret these manifests to resolve dependencies automatically.

### Installation

When a user requests a component, the CLI should:

1. Read its manifest.
2. Resolve its transitive dependencies.
3. Check which dependencies are already present.
4. Install only missing modules.
5. Record which modules were explicitly requested and which were installed as dependencies.

Example:

```text
Accordion
└── Button
```

If Button is already available, installing Accordion should reuse it instead of installing another copy.

### Removal

When a user requests removal of a component, the CLI should:

1. Identify the module being removed.
2. Check whether other installed modules depend on it.
3. Preserve dependencies that are still required.
4. Remove dependencies that are no longer needed, provided they were not explicitly requested by the user.
5. Update the installation registry.

The system must distinguish between explicitly requested modules and modules installed only as dependencies.

For example, if Accordion and Dialog both depend on Button, removing Accordion must not remove Button while Dialog still requires it.

## 6. Distribution and Build

Dependency manifests describe relationships between modules, but they do not replace the JavaScript module system or bundler dependency resolution.

The npm distribution of DC-UI remains the primary delivery model.

Consumers can import the complete library or individual component entry points. The build system and consumer bundler resolve JavaScript module dependencies and eliminate unused code when possible.

The manifest system is intended to support a separate managed distribution workflow, potentially through a CLI. It must not introduce a runtime dependency on the manifests for ordinary npm consumers.

## 7. Future Compatibility

Manifests should remain independent of React-specific implementation details whenever possible.

This allows the dependency model to evolve into a shared metadata layer across DC-UI implementations, including:

- DC-UI React
- DC-UI Angular
- DC-UI Android
- DC-UI iOS

Platform-specific implementations may have different dependency graphs while sharing common concepts and metadata conventions.

The manifest structure can also serve as an integration point for DC-UI Studio, enabling dependency visualization, component selection, installation planning, and compatibility analysis.

## 8. Consequences

### Benefits

- Clear separation between implementation and distribution metadata.
- Centralized dependency management.
- Reusable dependency definitions.
- Support for automatic installation and safe removal.
- Easier generation of dependency graphs and documentation.
- Potential reuse across multiple platform implementations.
- Foundation for future CLI and DC-UI Studio integration.

### Trade-offs

- Manifest schemas and validation will need to be maintained.
- The dependency graph must be checked for cycles and invalid references.
- The CLI will need an installation registry to distinguish direct requests from transitive dependencies.
- Manifest metadata must remain synchronized with actual component implementations.

## 9. Implementation Strategy

The initial implementation will establish the directory structure and manifest conventions without introducing the CLI or automated installation system.

Recommended sequence:

1. Create the `manifests/` directory.
2. Define and document the initial manifest schema.
3. Add manifests for existing components.
4. Validate manifest references and dependency cycles.
5. Keep the manifests independent of the current React build pipeline.
6. Develop dependency resolution and installation tooling as a separate future initiative.

## 10. Final Decision

DC-UI will maintain dependency manifests in a centralized `manifests/` directory, organized by module category.

Implementation code and distribution metadata will remain separate.

This establishes a foundation for dependency-aware distribution, future CLI tooling, and DC-UI Studio without adding unnecessary complexity to the current React library.

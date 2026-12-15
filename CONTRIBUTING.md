# Contributing to DC-UI

Thank you for your interest in contributing to DC-UI.

This document describes the development conventions, code quality standards, and validation procedures used in the project.

## Development Setup

### Requirements

- Node.js
- pnpm

Use the package manager version specified in `package.json`.

### Installation

Clone the repository and install the dependencies:

```bash
pnpm install
```

## Code Quality

DC-UI uses **Oxlint** as its primary linting tool to enforce code quality and detect potential issues.

### Running the Linter

Check the codebase for linting issues:

```bash
pnpm lint
```

Automatically fix supported issues where possible:

```bash
pnpm lint:fix
```

### Linting Rules

The project uses the following Oxlint plugins:

- `eslint`: General JavaScript rules.
- `typescript`: TypeScript-specific rules.
- `react`: React-specific rules and Hooks validation.
- `jsx-a11y`: JSX accessibility rules.
- `unicorn`: Additional code quality and best practices.
- `oxc`: Additional correctness and code quality rules.

The following rule categories are enabled:

| Category    | Severity | Purpose                                    |
| ----------- | -------- | ------------------------------------------ |
| Correctness | Error    | Detect potential bugs and incorrect code.  |
| Suspicious  | Warning  | Identify potentially problematic patterns. |
| Perf        | Warning  | Identify potential performance issues.     |

React Hooks rules are explicitly enforced:

- `react/rules-of-hooks`
- `react/exhaustive-deps`

Accessibility rules provided by `jsx-a11y` are enabled through the `correctness` category.

Some rules may be explicitly disabled when they conflict with the project's architecture or tooling configuration. These exceptions are maintained in `.oxlintrc.json`.

## Validation

Before submitting changes, run the following checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

All three commands must complete successfully.

## Contribution Guidelines

- Keep changes focused and aligned with the project's architecture.
- Follow existing naming conventions and code organization.
- Prefer reusable solutions over unnecessary duplication.
- Preserve TypeScript type safety.
- Consider accessibility when implementing or modifying components.
- Avoid introducing dependencies without a clear justification.
- Update documentation when introducing or changing public APIs or development conventions.

## Pull Requests

- Use a descriptive title that summarizes the change.
- Keep pull requests focused on a single issue or objective.
- Include a brief description of the changes.
- Reference the related issue.
- Ensure all validation checks pass before requesting review.

# Contributing to DC-UI

Thank you for your interest in contributing to DC-UI.

This document describes the development conventions, code quality standards, testing practices, and validation procedures used in the project.

## Development Setup

### Requirements

- Node.js
- pnpm

Use the Node.js and pnpm versions specified in the project configuration.

### Installation

Clone the repository and install the dependencies:

```bash
pnpm install
```

## Project Structure

DC-UI is organized as a pnpm monorepo.

- `packages/dc-ui`: Core package containing shared foundations, design tokens, themes, and CLI tooling.
- `packages/*`: Independently installable component packages under the `@dc-ui` scope.

### Architecture Guidelines

- Keep library implementation code inside its respective package.
- Shared foundations and styling infrastructure belong in `packages/dc-ui`.
- Component-specific implementations belong in their respective component packages.
- Keep primitives and styled components organized separately within component packages.
- Do not copy library implementation source into consumer projects.
- Consumer-owned token overrides and custom themes should remain in the consumer project.
- Official themes must be distributed through the core package.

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
- `typescript`: TypeScript-specific rules and validation.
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

## Testing

DC-UI uses **Vitest** as its test runner, together with **React Testing Library** for component testing.

The testing environment uses jsdom to provide a browser-like DOM environment.

### Running Tests

Run all tests once:

```bash
pnpm test
```

Run tests in watch mode during development:

```bash
pnpm test:watch
```

### Test Coverage

Generate a test coverage report:

```bash
pnpm test:coverage
```

Coverage reports are generated in the `coverage/` directory and should not be committed.

No global coverage thresholds are enforced at this stage.

### Testing Guidelines

- Keep component tests close to their implementation files.
- Use descriptive test names that explain the expected behavior.
- Prefer queries based on accessible roles and names.
- Use `@testing-library/user-event` to simulate user interactions.
- Test public component behavior, props, and interactions.
- Avoid testing implementation details.
- Consider visual testing separately when DOM-based tests are insufficient.

## Build

Each package has its own build process.

Build the core package:

```bash
pnpm --filter dc-ui build
```

Build a component package:

```bash
pnpm --filter @dc-ui/button build
```

When modifying shared foundations or package-level build configuration, verify the affected packages.

## Validation

Before submitting changes, run the project's complete validation command:

```bash
pnpm check
```

This command runs:

- Linting
- TypeScript type checking
- Tests

Additionally, build every package affected by your changes.

For changes affecting both the core package and the Button component, run:

```bash
pnpm --filter dc-ui build
pnpm --filter @dc-ui/button build
```

All applicable checks and builds must complete successfully before submitting a pull request.

Use `pnpm test:coverage` when evaluating test coverage.

## Contribution Guidelines

- Keep changes focused and aligned with the project's architecture.
- Follow existing naming conventions and code organization.
- Prefer reusable solutions over unnecessary duplication.
- Preserve TypeScript type safety.
- Consider accessibility when implementing or modifying components.
- Avoid introducing dependencies without a clear justification.
- Update documentation when introducing or changing public APIs or development conventions.
- Keep package dependencies explicit and aligned with the monorepo architecture.

## Pull Requests

- Use a descriptive title that summarizes the change.
- Keep pull requests focused on a single issue or objective.
- Include a brief description of the changes.
- Reference the related issue.
- Ensure all applicable validation checks and builds pass before requesting review.

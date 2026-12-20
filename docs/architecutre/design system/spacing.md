Spacing System

1. Purpose

The DC-UI Spacing System defines the spatial foundations used across the library, establishing consistent proportions, visual rhythm, and predictable layouts for primitives, components, and interface compositions.

It is organized into two main layers:

Primitive Spacing Tokens: raw spacing values that provide a consistent reference scale for defining distances, gaps, and dimensions throughout the interface.
Semantic Spacing Tokens: contextual spacing values that define the official spacing contract consumed by DC-UI components, abstracting layout decisions from their underlying primitive values.

The spacing system supports responsive behavior through semantic tokens that adapt to viewport width without requiring separate mobile and desktop token names.

Unlike typography tokens, semantic spacing values may change across responsive breakpoints to accommodate different layout constraints and available screen space.

Consumers can override, replace, or ignore any spacing value without modifying package files.

Core Principles
Consistency and visual rhythm guide the definition of spacing values.
Primitive tokens provide a shared reference scale without imposing rigid usage constraints.
Components must consume semantic spacing tokens rather than hardcoded values or primitive spacing tokens directly.
Semantic tokens represent contextual layout decisions rather than specific pixel measurements.
Responsive behavior is centralized in token definitions instead of being independently implemented by each component.
Spacing tokens remain independent of color themes and appearances unless explicitly overridden.
Consumers can customize spacing values without modifying package files.
The addition of new semantic tokens should be driven by recurring component requirements rather than isolated use cases. 2. Primitive Spacing Tokens

Source: src/foundations/tokens/spacing.css

Primitive spacing tokens represent raw spacing values organized into a compact scale inspired by increments of 4px.

They provide a shared reference system for defining consistent spatial relationships across the library.

Primitive tokens are intentionally context-independent. They do not prescribe where or how a particular spacing value should be used.

2.1 Spacing Scale

DC-UI defines twelve primitive spacing tokens, ranging from 4px to 96px.

All values use rem units to maintain compatibility with browser and user accessibility settings.

Token Value Equivalent (16px root)
--dc-space-1 0.25rem 4px
--dc-space-2 0.5rem 8px
--dc-space-3 0.75rem 12px
--dc-space-4 1rem 16px
--dc-space-5 1.25rem 20px
--dc-space-6 1.5rem 24px
--dc-space-8 2rem 32px
--dc-space-10 2.5rem 40px
--dc-space-12 3rem 48px
--dc-space-16 4rem 64px
--dc-space-20 5rem 80px
--dc-space-24 6rem 96px

The scale intentionally omits certain intermediate values to maintain a compact and predictable reference system.

2.2 Primitive Token Rules
Primitive spacing tokens must remain in rem units.
Primitive tokens are optional reference values and are not mandatory component dependencies.
Components must not consume primitive spacing tokens directly as their official spacing contract.
New primitive values should preserve the consistency and progression of the existing scale.
Primitive tokens must not introduce contextual or component-specific naming. 3. Semantic Spacing Tokens

Source: src/foundations/tokens/spacing.css

Semantic spacing tokens represent contextual spacing decisions consumed by DC-UI components.

Unlike primitive tokens, semantic tokens describe the purpose of a spacing value rather than its numerical magnitude.

This abstraction allows the library to evolve its spacing scale and responsive behavior without requiring changes to individual components.

3.1 Semantic Token Reference

DC-UI initially defines seven semantic spacing tokens.

Token Purpose
--dc-spacing-page Page horizontal and vertical padding.
--dc-spacing-container Internal container padding.
--dc-spacing-section Vertical distance between page sections.
--dc-spacing-grid Gap between grid items.
--dc-spacing-stack Gap between vertically stacked elements.
--dc-spacing-card Internal card padding.
--dc-spacing-dialog Internal dialog and modal padding.

These tokens establish the initial semantic spacing contract for DC-UI.

Additional semantic tokens may be introduced as recurring spacing requirements emerge across components and interface compositions.

3.2 Responsive Values

Semantic spacing tokens are defined using CSS custom properties and adapt their values according to viewport width.

The initial responsive configuration establishes two viewport ranges:

Breakpoint Range Behavior
Mobile Below 768px Default semantic spacing values.
Desktop 768px and above Expanded semantic spacing values.

The 768px breakpoint represents an initial DC-UI convention rather than a universal device classification.

Components consume the same semantic token names regardless of the active viewport. Only the underlying values change.

3.3 Mobile Defaults

The default semantic spacing values are applied below the desktop breakpoint.

Token Mobile Value
--dc-spacing-page var(--dc-space-2) var(--dc-space-2)
--dc-spacing-container var(--dc-space-4)
--dc-spacing-section var(--dc-space-8)
--dc-spacing-grid var(--dc-space-3)
--dc-spacing-stack var(--dc-space-3)
--dc-spacing-card var(--dc-space-4)
--dc-spacing-dialog var(--dc-space-4)
3.4 Desktop Overrides

Starting at 768px, semantic spacing tokens are redefined to accommodate larger available layouts.

Token Desktop Value
--dc-spacing-page var(--dc-space-4)
--dc-spacing-container var(--dc-space-6)
--dc-spacing-section var(--dc-space-12)
--dc-spacing-grid var(--dc-space-4)
--dc-spacing-stack var(--dc-space-4)
--dc-spacing-card var(--dc-space-4)
--dc-spacing-dialog var(--dc-space-6)
3.5 Semantic Token Rules
Components must consume semantic spacing tokens rather than primitive spacing tokens or hardcoded values.
Semantic tokens may reference primitive tokens or define custom CSS values.
Semantic tokens may use single values or compound CSS shorthand values when appropriate.
Responsive changes must be centralized in the spacing token definitions.
Components must not independently redefine the global responsive spacing contract.
Adding, renaming, or removing public semantic spacing tokens must be treated as an API change. 4. Responsive Behavior and Customization

Source: src/foundations/tokens/spacing.css

Unlike typography tokens, semantic spacing tokens are responsive by default.

Their values are initially defined in :root and selectively overridden through CSS media queries.

This approach allows components to maintain consistent token references while adapting their layouts to different viewport sizes.

4.1 Responsive Configuration

The initial responsive implementation uses a single desktop breakpoint:

css
/_ Mobile defaults _/

:root {
--dc-spacing-page: var(--dc-space-2) var(--dc-space-2);
--dc-spacing-container: var(--dc-space-4);
--dc-spacing-section: var(--dc-space-8);
--dc-spacing-grid: var(--dc-space-3);
--dc-spacing-stack: var(--dc-space-3);
--dc-spacing-card: var(--dc-space-4);
--dc-spacing-dialog: var(--dc-space-4);
}

/_ Desktop overrides _/

@media (min-width: 768px) {
:root {
--dc-spacing-page: var(--dc-space-4);
--dc-spacing-container: var(--dc-space-6);
--dc-spacing-section: var(--dc-space-12);
--dc-spacing-grid: var(--dc-space-4);
--dc-spacing-stack: var(--dc-space-4);
--dc-spacing-card: var(--dc-space-4);
--dc-spacing-dialog: var(--dc-space-6);
}
}

The breakpoint is intentionally centralized so consumers can adjust the responsive convention without modifying individual components.

4.2 Customizing Spacing Tokens

Consumers can override any primitive or semantic spacing token in their own stylesheet.

Custom declarations must be loaded after DC-UI stylesheets to ensure cascade precedence.

For example:

css
:root {
/_ Primitive overrides _/
--dc-space-4: 1.125rem;
--dc-space-8: 2.25rem;

/_ Semantic overrides _/
--dc-spacing-page: 16px 32px;
--dc-spacing-grid: 20px;
--dc-spacing-card: 24px;
}

Semantic tokens can be overridden directly without changing their underlying primitive values.

They accept any valid CSS length or shorthand value appropriate to their usage.

4.3 Responsive Customization

Consumers can also customize responsive spacing values by overriding the semantic tokens inside their own media queries.

For example:

css
:root {
--dc-spacing-page: 8px 16px;
--dc-spacing-section: 32px;
}

@media (min-width: 768px) {
:root {
--dc-spacing-page: 24px;
--dc-spacing-section: 64px;
}
}

This allows downstream design systems to adopt different spacing conventions while preserving the same semantic token API.

4.4 Future Container-Based Responsiveness

The initial implementation uses viewport-based media queries.

As DC-UI evolves, container queries may be evaluated for components whose spacing should respond to their available container dimensions rather than the overall viewport.

This distinction is particularly relevant for reusable components embedded in different layout contexts.

Container-based responsiveness is not part of the initial spacing contract.

5. Spacing System Architecture

The spacing system follows this dependency direction:

text
Primitive Spacing Tokens
(src/foundations/tokens/spacing.css)
|
| Provide reference values for
v
Semantic Spacing Tokens
|
| Adapt through responsive media queries
v
Responsive Spacing Values
|
| Consumed by
v
DC-UI Components

Primitive spacing tokens establish a shared numerical reference scale.

Semantic spacing tokens define the public spacing API consumed by components.

Responsive media queries adjust semantic values according to the viewport without changing the token names referenced by components.

Components consume semantic spacing tokens exclusively, allowing DC-UI to maintain consistent spatial relationships while remaining responsive and customizable.

6. Integration with the Token Entry Point

Source: src/foundations/tokens/index.css

The spacing stylesheet is imported alongside the existing color and typography token definitions.

css
/_ src/foundations/tokens/index.css _/

@import "./colors.css";
@import "./typography.css";
@import "./spacing.css";

This ensures spacing tokens are registered through the standard DC-UI token entry point and are available to components and consumers.

Spacing remains independent of color themes, appearances, and typography definitions.

Consumers importing the standard token entry point receive the complete set of primitive and semantic spacing tokens.

7. Design Decisions and Future Considerations

The initial spacing system establishes a deliberately small and flexible foundation.

The following decisions guide its evolution:

Primitive scale: A compact scale inspired by 4px increments provides predictable reference values without requiring consumers to follow it rigidly.
Semantic abstraction: Seven semantic tokens establish the initial public API while avoiding unnecessary token proliferation.
Responsive behavior: A single 768px breakpoint provides an initial mobile-to-desktop transition without introducing separate token names for each viewport.
Compound values: Semantic tokens support CSS shorthand values, allowing contextual spacing such as page padding to define multiple dimensions through a single token.
Consumer flexibility: Both primitive and semantic tokens can be overridden independently.
Future extensibility: Additional breakpoints, semantic tokens, or container-based behavior may be introduced as component requirements become clearer.

The 768px breakpoint should be considered an initial convention rather than a permanent architectural constraint.

As the component library develops, spacing behavior should be evaluated against actual component layouts and container dimensions to determine whether viewport-based or container-based responsiveness provides the most appropriate abstraction.

The goal is to maintain a small, stable, and predictable spacing API without restricting the flexibility required by downstream design systems.

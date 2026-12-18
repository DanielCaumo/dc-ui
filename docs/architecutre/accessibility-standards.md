# DC-UI — Accessibility Standards

## Overview

DC-UI follows accessibility standards to ensure that its components provide inclusive, predictable, and usable experiences across different interaction methods and assistive technologies.

Accessibility is considered a fundamental part of component design and implementation, rather than a separate enhancement.

These standards establish the accessibility requirements, implementation conventions, and validation practices that guide the development of DC-UI components.

DC-UI uses Base UI as its internal foundation for accessible component behavior. The library should leverage its existing accessibility implementations while ensuring that its own APIs, wrappers, styles, and compositions preserve and complement those capabilities.

## Accessibility Reference

DC-UI uses **WCAG 2.2 Level AA** as its primary accessibility reference.

The standards provide guidance for:

- Perceivable content and interface elements.
- Operable interactions and navigation.
- Understandable information and behavior.
- Robust compatibility with assistive technologies.

WCAG conformance is evaluated against the actual rendered interface and its behavior. Using accessible primitives or semantic tokens alone does not guarantee conformance.

## Core Principles

### 1. Semantic HTML

Components should use native HTML elements whenever appropriate.

- Prefer semantic elements over generic containers.
- Preserve the native behavior and semantics of HTML elements.
- Use interactive elements according to their intended purpose.
- Keep visual presentation independent from semantic meaning.
- Ensure that every interactive component exposes an appropriate accessible name.

Native HTML semantics should be preferred over manually recreating equivalent ARIA behavior.

### 2. Keyboard Navigation and Focus

All interactive components must support appropriate keyboard interaction.

- Interactive elements must be reachable and operable using a keyboard.
- Keyboard interaction should follow established platform conventions.
- Focus must remain visible during keyboard navigation.
- Focus indicators must provide sufficient visual distinction.
- Components that manage focus must define predictable focus entry, navigation, and restoration behavior.
- Keyboard interaction must not introduce unexpected focus traps.

Custom styling must not remove or obscure visible focus indicators.

### 3. ARIA and Accessible States

ARIA attributes should complement native HTML semantics when necessary.

- Prefer native HTML attributes and semantics whenever possible.
- Provide accessible names and descriptions where required.
- Expose relevant component states to assistive technologies.
- Keep accessibility attributes synchronized with the actual component state.
- Avoid redundant, contradictory, or unnecessary ARIA attributes.

Common states include:

- Disabled.
- Invalid.
- Expanded.
- Collapsed.
- Selected.
- Checked.
- Pressed.
- Required.
- Busy.

Components must communicate relevant states through semantic attributes and appropriate accessibility relationships.

### 4. Visual Accessibility

Visual presentation must support users with different visual abilities.

- Text and interface elements must meet applicable WCAG contrast requirements.
- Color must not be the only means of communicating information.
- Interactive elements must have distinguishable visual states.
- Focus indicators must remain visible against their surrounding backgrounds.
- Text must remain usable when zoomed or resized.

Contrast requirements include:

| Element                              | Minimum contrast |
| ------------------------------------ | ---------------: |
| Normal text                          |            4.5:1 |
| Large text                           |              3:1 |
| Relevant non-text interface elements |              3:1 |

Large text follows WCAG definitions: at least 18pt regular or 14pt bold.

Contrast must be evaluated using the actual foreground and background combinations. The existence of semantic color tokens does not guarantee sufficient contrast.

### 5. Target Size and Interaction

Interactive controls should provide sufficient space for reliable interaction.

DC-UI uses WCAG 2.2 Success Criterion 2.5.8 (Target Size Minimum) as its baseline.

- Targets should generally be at least 24 × 24 CSS pixels or satisfy the criterion's spacing requirements.
- Applicable WCAG exceptions must be considered.
- Larger targets should be preferred when practical, especially for frequently used controls.
- Components must not rely exclusively on hover interactions.
- Pointer and keyboard interactions should provide equivalent functionality.

### 6. Forms and User Feedback

Form components must expose their purpose, requirements, and validation states accessibly.

- Controls must have accessible labels.
- Additional instructions and descriptions must be programmatically associated with their controls.
- Required fields must be communicated semantically.
- Invalid states must be exposed to assistive technologies.
- Validation messages must be associated with the relevant controls.
- Feedback must not rely exclusively on color.
- Dynamic feedback should be communicated appropriately without producing unnecessary announcements.

### 7. Responsive and Motion Accessibility

Components must remain usable across different viewport sizes and accessibility preferences.

- Interfaces must support zoom and text resizing.
- Content must reflow without unnecessary horizontal scrolling, where applicable.
- Interactive functionality must not depend on a specific pointer device.
- Animations and transitions should respect the user's `prefers-reduced-motion` preference.
- Motion must not be essential to understanding information or completing interactions.

## Base UI Integration

Base UI provides the internal foundation for accessible component behavior in DC-UI.

DC-UI should reuse its existing accessibility capabilities instead of unnecessarily reimplementing them.

### Base UI Responsibilities

Depending on the component, Base UI may provide:

- Semantic element structure.
- Keyboard interaction.
- Focus management.
- ARIA attributes and relationships.
- Accessible interaction states.
- Interaction behavior for complex components.

### DC-UI Responsibilities

DC-UI remains responsible for ensuring that its public components preserve and complement those capabilities.

- Component wrappers must preserve relevant native and Base UI properties.
- Public APIs must not prevent consumers from using supported accessibility attributes.
- Custom styles must not compromise focus visibility or contrast.
- Component compositions must preserve semantic relationships.
- Additional behavior introduced by DC-UI must follow the same accessibility standards.

Base UI should not be treated as an automatic guarantee of accessibility. Its behavior must remain intact through DC-UI's implementation and customization layers.

## Accessibility Testing and Validation

Accessibility must be considered during component development and validated through automated and manual testing.

### Automated Testing

DC-UI uses automated accessibility checks to identify common implementation issues.

The testing strategy includes:

- Static code analysis for common accessibility mistakes.
- Automated accessibility analysis of rendered component markup.
- Accessibility tests integrated into the component test suite.
- Browser-based accessibility validation for complex interactions as the component library evolves.

Automated checks should cover relevant component variants and states.

The initial implementation will use axe-core integrated with Vitest, starting with the existing Button component.

### Manual Validation

Automated tools cannot identify every accessibility issue.

Manual validation should complement automated checks and include:

- Keyboard navigation.
- Focus visibility and behavior.
- Accessible naming and descriptions.
- Interaction behavior.
- Visual contrast.
- Screen reader compatibility where appropriate.

### Testing Limitations

Passing automated accessibility tests does not establish complete WCAG conformance.

Accessibility must be evaluated in the context of the rendered component, its interactions, visual presentation, and supported usage scenarios.

## Component Accessibility Requirements

Every DC-UI component must consider the following requirements during implementation:

| Area        | Requirement                                                |
| ----------- | ---------------------------------------------------------- |
| Semantics   | Appropriate native HTML semantics                          |
| Naming      | Accessible name and description when required              |
| Keyboard    | Appropriate keyboard interaction                           |
| Focus       | Visible and predictable focus behavior                     |
| ARIA        | Correct attributes and accessible states                   |
| Visuals     | Applicable contrast requirements                           |
| Interaction | No functionality dependent exclusively on hover            |
| Motion      | Respect reduced-motion preferences                         |
| Validation  | Automated and manual accessibility checks where applicable |

Requirements should be adapted to the component's purpose and interaction model. Not every requirement applies identically to every component.

## Initial Reference Component: Button

The existing Button component serves as the first accessibility reference for DC-UI.

Its implementation and tests should validate:

- Native button semantics.
- Appropriate accessible naming.
- Correct `type` behavior (`button`, `submit`, anda `reset`).
- Keyboard operability.
- Visible focus indicators.
- Sufficient contrast across variants.
- Appropriate disabled-state behavior.
- Preservation of relevant native HTML properties.

The Button establishes the initial implementation and testing conventions for future components.

## Out of Scope

These standards do not imply:

- Complete WCAG certification or conformance guarantees.
- Reimplementation of accessibility behavior already provided by Base UI.
- Complete accessibility audits of components that have not yet been implemented.
- A dedicated automated accessibility testing platform.
- Guaranteed accessibility of arbitrary consumer-created content or custom themes.

Consumers remain responsible for validating their own application context, customizations, and theme combinations.

## References

- [WCAG 2.2 — W3C Recommendation](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [axe-core](https://github.com/dequelabs/axe-core)
- [Base UI Documentation](https://base-ui.com/)
- [MDN — Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## Maintenance

These standards should evolve alongside DC-UI components, platform capabilities, and accessibility guidelines.

New component implementations must follow these conventions, and existing implementations should be reviewed when their APIs, behaviors, or visual foundations change.

## Summary

Optimizes DC-UI's CSS distribution by separating core styles, optional font loading, and Tailwind integration into dedicated entrypoints.

## Changes

- Separated Foundations styles (tokens and themes) from component styles.
- Added `all.css` as the complete stylesheet entrypoint, including Foundations and all implemented component styles.
- Added `foundations.css` for consumers who prefer modular styling.
- Added individual component stylesheet entrypoints, starting with `button.css`.
- Isolated bundled font imports in the optional `fonts.css` entrypoint.
- Simplified `tailwind.css` to contain only Tailwind v4 `@theme inline` token mappings.
- Adjusted the build pipeline to preserve the Tailwind bridge without regular CSS processing.
- Updated source and manifest distribution to support future selective component installation through the CLI.
- Excluded test files from distributed source files.
- Updated project documentation to reflect the new styling architecture and consumption options.

## CSS Bundle Sizes

| File              |      Size |
| ----------------- | --------: |
| `all.css`         |  11.12 KB |
| `foundations.css` |  10.06 KB |
| `button.css`      |   1.06 KB |
| `fonts.css`       | 897.79 KB |
| `tailwind.css`    |   1.47 KB |

The font stylesheet remains independently available, while the default styling entrypoint no longer forces consumers to load bundled font families.

## Validation

- [x] Production build completed successfully.
- [x] TypeScript declarations generated.
- [x] Source files and manifests included in the distribution.
- [x] Test files excluded from distributed source.
- [x] Package contents verified with `pnpm pack`.
- [x] Project documentation updated.

## Consumer Usage

**Complete standalone styling:**

```css
@import "dc-ui/all.css";
```

**Modular styling:**

```css
@import "dc-ui/foundations.css";
@import "dc-ui/button.css";
```

**Optional fonts:**

```css
@import "dc-ui/fonts.css";
```

**Tailwind v4 integration:**

```css
@import "tailwindcss";
@import "dc-ui/all.css";
@import "dc-ui/tailwind.css";
```

`all.css` already includes Foundations, so it should not be combined with `foundations.css` unless duplicate imports are intentional.

## Scope

This PR focuses on CSS distribution, build output, and documentation. It does not change the design token system, component behavior, or font dependency strategy.
